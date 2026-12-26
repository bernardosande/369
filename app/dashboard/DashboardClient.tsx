'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { useState, useMemo, useEffect, useRef } from 'react';
import {
  getWorkoutByDay,
  buildWorkoutPlaylist,
  getLevelConfig,
  getFocusForDay,
  getEstimatedWorkoutMinutes,
  ExerciseGroup,
  PlaylistItem,
  WorkoutLevel,
} from '@/lib/workouts';
import { parseWorkoutDraft, readWorkoutDraft, tickWorkoutDraft, writeWorkoutDraft, type WorkoutDraft } from '@/lib/workout-draft'
import { ExerciseDemonstration, getAnimation } from '@/components/ExerciseDemonstration';
import { AnimationFrame } from '@/components/ExerciseAnimation';
import { CharacterPicker } from '@/components/CharacterPicker';
import { Timer } from '@/components/Timer';
import { Glow, Icon, IconButton, Logo, Notice } from '@/components/ui';
import {
  MonthCalendar,
  ShareSheet,
  ProgressCard,
  CopyShareButton,
  StatCard,
  WeekStrip,
  completedKeys,
  monthName,
  plural,
  progressStats,
  useToday,
  type ShareInfo,
} from '@/components/progress';
import { listVolume, parseVolume, setVolume } from '@/lib/volume';
import { useCharacter } from '@/lib/character';
import { soundEffects } from '@/lib/audio';
import {
  setVoiceMuted,
  getVoiceMuted,
  announceExerciseStart,
  announceRestStart,
  announceHalfTime,
  announceFiveSeconds,
  announceWorkoutComplete,
} from '@/lib/speech';

// ─── Types ─────────────────────────────────────────────────
type Profile = {
  id: string
  full_name: string | null
  current_day_index: number
  workout_draft?: unknown
}

type Props = {
  user: User
  profile: Profile | null
}

type Completion = { completed_at: string; next_day_index: number }

// What was prescribed in the workout, in playlist order, to keep in the history
function prescribedExercises(day: number, level: WorkoutLevel) {
  const seen = new Set<string>()
  return buildWorkoutPlaylist(getWorkoutByDay(day, level), level).flatMap(item => {
    if (item.type !== 'exercise' || seen.has(`${item.phase}:${item.exercise.id}`)) return []
    seen.add(`${item.phase}:${item.exercise.id}`)
    const { id, name, sets, repsOrTime } = item.exercise
    return [{ phase: item.phase, id, name, sets, repsOrTime }]
  })
}

const LEVELS: WorkoutLevel[] = [1, 2, 3]
const PHASE_LABEL: Record<PlaylistItem['phase'], string> = {
  warmup: 'Alongamento',
  workout: 'Treino principal',
  cooldown: 'Desalongamento',
}

// ─── Component ─────────────────────────────────────────────
export default function DashboardClient({ user, profile }: Props) {
  const supabase = createClient()
  const router = useRouter()

  const [draft, setDraft] = useState<WorkoutDraft | null>(null)
  const draftRef = useRef<WorkoutDraft | null>(null)
  const [hasRestoredDraft, setHasRestoredDraft] = useState(false)
  const [restoredStep, setRestoredStep] = useState(false)
  const [completion, setCompletion] = useState<Completion | null>(null)
  const [savedNextDay, setSavedNextDay] = useState(1)
  const savingRef = useRef(false)
  const syncRef = useRef<Promise<unknown>>(Promise.resolve())
  const [isFinishing, setIsFinishing] = useState(false)
  const [saveError, setSaveError] = useState(false)
  const [selectedLevel, setSelectedLevel] = useState<WorkoutLevel>(1)
  const [isVoiceMutedState, setIsVoiceMutedState] = useState(getVoiceMuted())
  const [completedDates, setCompletedDates] = useState<string[]>([])
  const [view, setView] = useState<'painel' | 'mes'>('painel')
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const today = useToday()
  const character = useCharacter()

  // ── Data ─────────────────────────────────────────────────
  const activeDay = Math.max(profile?.current_day_index || 1, savedNextDay)
  const currentDayIndex = draft?.day ?? activeDay
  const currentStepIndex = draft?.step ?? 0
  const phase = completion ? 'finished' : draft?.pending ? 'saving' : draft ? 'playing' : 'overview'
  const currentFocus = useMemo(() => getFocusForDay(currentDayIndex), [currentDayIndex])
  const workoutDay = useMemo(() => getWorkoutByDay(currentDayIndex, selectedLevel), [currentDayIndex, selectedLevel])
  const playlist = useMemo(() => buildWorkoutPlaylist(workoutDay, selectedLevel), [workoutDay, selectedLevel])
  const levelConfig = useMemo(() => getLevelConfig(selectedLevel), [selectedLevel])

  const currentItem = playlist[currentStepIndex]

  // Progresso: datas concluídas, incluindo o treino que acabou de ser salvo
  const allCompletedDates = useMemo(
    () => completion && !completedDates.includes(completion.completed_at) ? [...completedDates, completion.completed_at] : completedDates,
    [completion, completedDates]
  )
  const doneDays = useMemo(() => completedKeys(allCompletedDates), [allCompletedDates])
  const stats = useMemo(() => progressStats(doneDays, today), [doneDays, today])

  // Exercícios de cada fase, na ordem do treino, para o "3 de 6" da barra superior
  const phaseExercises = useMemo(() => {
    const ids: Record<PlaylistItem['phase'], string[]> = { warmup: [], workout: [], cooldown: [] }
    for (const item of playlist) {
      if (item.type === 'exercise' && !ids[item.phase].includes(item.exercise.id)) ids[item.phase].push(item.exercise.id)
    }
    return ids
  }, [playlist])

  // Onde a barra de progresso muda de fase
  const phaseBreaks = useMemo(
    () => playlist.flatMap((item, index) => (index > 0 && item.phase !== playlist[index - 1].phase ? [index / playlist.length] : [])),
    [playlist]
  )

  useEffect(() => {
    if (hasRestoredDraft) return
    // The newest copy wins: this browser's or the server's (another device, or a browser that lost its data)
    const local = readWorkoutDraft(user.id, activeDay)
    const online = parseWorkoutDraft(profile?.workout_draft, activeDay)
    const saved = online && (online.savedAt ?? 0) > (local?.savedAt ?? 0) ? online : local
    if (saved) {
      if (saved === online) writeWorkoutDraft(user.id, saved)
      const steps = buildWorkoutPlaylist(getWorkoutByDay(saved.day, saved.level))
      const restored = { ...saved, step: Math.min(saved.step, steps.length - 1) }
      draftRef.current = restored
      setDraft(restored)
      setSelectedLevel(restored.level)
      setRestoredStep(true)
    }
    setHasRestoredDraft(true)
  }, [activeDay, hasRestoredDraft, user.id, profile?.workout_draft])

  // Busca histórico de treinos concluídos no Supabase
  useEffect(() => {
    if (!profile?.id) return;
    let cancelled = false
    const fetchLogs = async () => {
      const { data } = await supabase
        .from('cali_workout_logs')
        .select('completed_at')
        .eq('profile_id', profile.id);

      if (data && !cancelled) {
        setCompletedDates(data.map(d => d.completed_at));
      }
    };
    fetchLogs();
    return () => { cancelled = true }
  }, [profile?.id, supabase, activeDay]);

  // Anúncios em áudio e som quando o passo do treino muda
  useEffect(() => {
    if (phase === 'playing' && currentItem) {
      if (currentItem.type === 'exercise') {
        soundEffects.playStart();
        announceExerciseStart(
          currentItem.exercise.name,
          currentItem.currentSet,
          currentItem.exercise.sets
        );
      } else if (currentItem.type === 'rest') {
        announceRestStart(currentItem.duration, currentItem.nextExerciseName);
      }
    }
  }, [phase, currentStepIndex, currentItem]);

  // ── Logic ────────────────────────────────────────────────
  const handleToggleVoice = () => {
    const nextMuted = !isVoiceMutedState;
    setVoiceMuted(nextMuted);
    setIsVoiceMutedState(nextMuted);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  // Copies the workout in progress to the server, one request at a time so an older step never overwrites a newer one.
  // A pending (finished) workout is not sent: completing the day clears the server copy.
  const saveDraftOnline = (next: WorkoutDraft | null) => {
    if (next?.pending) return
    syncRef.current = syncRef.current
      .then(() => supabase.from('cali_profiles').update({ workout_draft: next }).eq('id', user.id))
      .catch(() => undefined)
  }

  const updateDraft = (next: WorkoutDraft | null) => {
    const stamped = next && { ...next, savedAt: Date.now() }
    draftRef.current = stamped
    setRestoredStep(false)
    writeWorkoutDraft(user.id, stamped)
    saveDraftOnline(stamped)
    setDraft(stamped)
  }

  const handleFinishDay = async (pending: WorkoutDraft) => {
    if (savingRef.current) return
    savingRef.current = true
    setIsFinishing(true)
    setSaveError(false)
    try {
      await Promise.race([syncRef.current, new Promise(resolve => setTimeout(resolve, 3000))])
      const { data, error } = await supabase
        .rpc('complete_cali_workout', {
          p_day_index: pending.day,
          p_level: pending.level,
          p_duration_seconds: Math.min(Math.round((pending.elapsedMs ?? 0) / 1000), 86400),
          p_exercises: prescribedExercises(pending.day, pending.level),
        })
        .single<Completion>()
      if (error || !data) {
        setSaveError(true)
        return
      }
      writeWorkoutDraft(user.id, null)
      setCompletion(data)
      announceWorkoutComplete()
    } catch {
      setSaveError(true)
    } finally {
      savingRef.current = false
      setIsFinishing(false)
    }
  }

  const returnToOverview = () => {
    if (!completion) return
    const saved = completion.completed_at
    setCompletedDates(dates => dates.includes(saved) ? dates : [...dates, saved])
    setSavedNextDay(completion.next_day_index)
    setCompletion(null)
    updateDraft(null)
    router.refresh()
  }

  const goNext = () => {
    const playing = draftRef.current
    if (!playing || playing.pending || playing.step !== currentStepIndex) return
    if (currentItem?.type === 'exercise') {
      soundEffects.playFinish();
    }
    if (currentStepIndex < playlist.length - 1) {
      updateDraft({ ...tickWorkoutDraft(playing), step: playing.step + 1 })
    } else {
      const pending = { ...tickWorkoutDraft(playing), pending: true }
      updateDraft(pending)
      void handleFinishDay(pending)
    }
  };

  const goBack = () => {
    const playing = draftRef.current
    if (!playing || playing.pending || playing.step !== currentStepIndex) return
    updateDraft(playing.step > 0 ? { ...tickWorkoutDraft(playing), step: playing.step - 1 } : null)
  };

  const startWorkout = () => {
    if (!hasRestoredDraft || draftRef.current) return
    updateDraft({ day: currentDayIndex, level: selectedLevel, step: 0, pending: false, elapsedMs: 0, tickAt: Date.now() })
  };

  const exitWorkout = () => {
    if (window.confirm('Sair do treino? O progresso deste treino será perdido.')) updateDraft(null)
  }

  // ── Onboarding Redirect ──────────────────────────────────
  if (!profile || !profile.full_name) {
    return (
      <main className="relative flex min-h-[100dvh] items-center overflow-hidden">
        <Glow className="-top-[120px] left-1/2 h-[180px] w-[360px] -translate-x-1/2" />
        <div className="page relative flex flex-col items-center gap-[24px] text-center">
          <span className="t-rotulo text-brand-orange">Bem-vindo ao 369</span>
          <h1 className="t-hero">VAMOS COMEÇAR</h1>
          <button type="button" onClick={() => router.push('/onboarding')} className="btn-orange">
            Configurar perfil
          </button>
        </div>
      </main>
    )
  }

  const shareInfo: ShareInfo = {
    name: profile.full_name,
    monthCount: stats.monthCount,
    month: today ? monthName(today) : '',
    streak: stats.streak,
    doneToday: stats.doneToday,
    weekCount: stats.weekCount,
    totalCompleted: allCompletedDates.length,
    workoutLine: completion
      ? `🏆 *Dia ${currentDayIndex} concluído!*\n💪 *Foco:* ${currentFocus}\n⚡ *Nível:* ${levelConfig.label}`
      : undefined,
  }

  const voiceButton = (
    <IconButton
      icon="voz"
      label={isVoiceMutedState ? 'Ativar a voz do treino' : 'Silenciar a voz do treino'}
      aria-pressed={!isVoiceMutedState}
      dimmed={isVoiceMutedState}
      onClick={handleToggleVoice}
    />
  )

  // ── Barra do app ─────────────────────────────────────────
  const renderAppBar = () => (
    <div className="relative z-20 lg:border-b lg:border-brand-border">
      <header className="page flex items-center justify-between pt-[18px] lg:pt-0">
        <Logo />
        <div className="flex items-center gap-[9px]">
          <span className="t-corpo hidden text-white/70 lg:inline">{profile.full_name}</span>
          {voiceButton}
          <div className="relative">
            <IconButton icon="menu" label="Menu" aria-expanded={isMenuOpen} aria-haspopup="menu" onClick={() => setIsMenuOpen(open => !open)} />
            {isMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)} />
                <div role="menu" className="absolute right-0 top-[57px] z-50 flex w-[222px] flex-col rounded-[9px] border border-brand-border bg-brand-gray p-[6px]">
                  <button type="button" role="menuitem" onClick={() => router.push('/catalogo')} className="t-destaque rounded-[6px] p-[12px] text-left hover:bg-white/[0.04]">
                    Catálogo de exercícios
                  </button>
                  <CharacterPicker />
                  <button type="button" role="menuitem" onClick={handleLogout} className="t-destaque rounded-[6px] p-[12px] text-left text-white/70 hover:bg-white/[0.04]">
                    Sair
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>
    </div>
  )

  // ── Painel do dia ────────────────────────────────────────
  const renderOverview = () => {
    const estimatedMinutes = getEstimatedWorkoutMinutes(playlist)
    const blocks: { title: string; groups: ExerciseGroup[] }[] = [
      { title: 'Alongamento', groups: workoutDay.warmup },
      { title: 'Treino principal', groups: workoutDay.exercises },
      { title: 'Desalongamento', groups: workoutDay.cooldown },
    ].filter(block => block.groups.length > 0)
    const exerciseCount = blocks.reduce((count, block) => count + block.groups.flat().length, 0)
    const weekMessage = !today
      ? ''
      : stats.doneToday
        ? stats.streak > 1 ? `Treino de hoje feito. Sequência de ${stats.streak} dias.` : 'Treino de hoje feito. Primeiro dia da sequência.'
        : stats.streak > 0
          ? `Você treinou ${plural(stats.streak, 'dia seguido', 'dias seguidos')}. Treine hoje para manter a sequência.`
          : 'Sua sequência começa hoje. Termine o treino para marcar o primeiro dia.'

    return (
      <main className="page relative flex flex-col gap-[36px] pb-[48px] pt-[36px] lg:grid lg:grid-cols-[528px_1fr] lg:items-start lg:gap-[72px] lg:pb-[96px] lg:pt-[60px]">
        <section className="flex flex-col gap-[36px]">
          <div className="flex flex-col gap-[9px]">
            <span className="t-rotulo text-brand-orange">Treino de hoje · dia {currentDayIndex}</span>
            <h1 className="t-hero uppercase">{currentFocus}</h1>
            <p className="t-valor flex flex-wrap gap-x-[18px] text-white/70">
              <span>{estimatedMinutes} min</span>
              <span>{plural(exerciseCount, 'exercício', 'exercícios')}</span>
              <span>{plural(blocks.length, 'bloco', 'blocos')}</span>
            </p>
          </div>

          <div className="flex flex-col gap-[9px]">
            <span id="nivel-label" className="t-rotulo text-white/50">Escolha o nível de hoje</span>
            {activeDay === 1 && (
              <p className="t-corpo text-white/70">
                Primeiro treino de calistenia? Comece pelo iniciante. Você pode ajustar o nível a cada sessão.
              </p>
            )}
            <div role="radiogroup" aria-labelledby="nivel-label" className="flex flex-col gap-[9px]">
              {LEVELS.map(level => {
                const config = getLevelConfig(level)
                const isSelected = selectedLevel === level
                const minutes = getEstimatedWorkoutMinutes(buildWorkoutPlaylist(getWorkoutByDay(currentDayIndex, level)))
                return (
                  <button
                    key={level}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedLevel(level)}
                    className={`flex w-full items-center gap-[12px] rounded-[9px] border px-[18px] py-[15px] text-left transition-colors ${
                      isSelected ? 'border-brand-orange bg-brand-orange/[0.12]' : 'border-brand-border hover:border-brand-border2'
                    }`}
                  >
                    {isSelected
                      ? <Icon name="selecao" size={18} />
                      : <span className="size-[18px] shrink-0 rounded-full border-2 border-brand-border2" />}
                    <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                      <span className="t-destaque">{config.label}</span>
                      <span className={`t-corpo ${isSelected ? 'text-white/70' : 'text-white/50'}`}>{config.description}</span>
                    </span>
                    <span className={`t-valor shrink-0 ${isSelected ? 'text-brand-orange' : 'text-white/50'}`}>{minutes} min</span>
                  </button>
                )
              })}
            </div>
          </div>

          <button type="button" onClick={startWorkout} disabled={!hasRestoredDraft} className="btn-orange w-full">
            Iniciar treino
          </button>
        </section>

        <section className="flex min-w-0 flex-col gap-[36px]">
          <div className="card flex flex-col gap-[18px] p-[18px] lg:p-[24px]">
            <div className="flex items-center justify-between gap-[12px]">
              <span className="t-rotulo text-white/50">Sua semana</span>
              <span className="t-valor text-white/70">{stats.weekCount} de 7 treinos</span>
            </div>
            <WeekStrip done={doneDays} today={today} />
            <p className="t-corpo min-h-[21px] text-white/70">{weekMessage}</p>
            <button type="button" onClick={() => { setView('mes'); window.scrollTo(0, 0) }} className="t-destaque flex items-center gap-[6px] self-start text-brand-orange">
              Ver o mês <Icon name="seta" size={18} />
            </button>
          </div>

          <div className="flex flex-col gap-[24px]">
            <span className="t-rotulo text-white/50">O que tem no treino</span>
            {blocks.map(block => (
              <div key={block.title} className="flex flex-col gap-[3px]">
                <div className="t-rotulo flex justify-between">
                  <span className="text-brand-orange">{block.title}</span>
                  <span className="text-white/50">{block.groups.flat().length}</span>
                </div>
                <ul>
                  {block.groups.flat().map(exercise => (
                    <li key={exercise.id} className="flex items-center justify-between gap-[12px] border-b border-brand-border py-[12px]">
                      <span className="t-corpo">{exercise.name}</span>
                      <span className="t-valor shrink-0 text-white/70">{listVolume(exercise)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="t-corpo text-white/50">
              Treino principal em circuito: descanso de {levelConfig.restBetweenSets} s entre exercícios e {levelConfig.restBetweenBlocks} s entre voltas.
            </p>
          </div>
        </section>
      </main>
    )
  }

  // ── Seu mês ──────────────────────────────────────────────
  const renderMonth = () => (
    <>
      <div className="relative z-20 lg:border-b lg:border-brand-border">
        <header className="page flex items-center justify-between pt-[18px] lg:pt-0">
          <IconButton icon="voltar" label="Voltar ao painel" onClick={() => { setView('painel'); window.scrollTo(0, 0) }} />
          <Logo />
          <IconButton icon="compartilhar" label="Compartilhar progresso" onClick={() => setIsShareOpen(true)} />
        </header>
      </div>
      <main className="page relative flex flex-col gap-[24px] pb-[36px] pt-[24px] lg:gap-[36px] lg:pb-[96px] lg:pt-[60px]">
        <div className="flex flex-col gap-[6px]">
          <span className="t-rotulo text-brand-orange">{today ? `${monthName(today)} de ${today.getFullYear()}` : ' '}</span>
          <h1 className="t-titulo lg:t-hero lg:uppercase">
            {stats.monthCount} {stats.monthCount === 1 ? 'treino' : 'treinos'} no mês
          </h1>
        </div>
        <div className="flex flex-col gap-[24px] lg:grid lg:grid-cols-[auto_1fr_420px] lg:items-start lg:gap-[48px]">
          <div className="flex gap-[12px] lg:order-2 lg:flex-col lg:gap-[18px]">
            <StatCard value={stats.streak} label="Dias seguidos" />
            <StatCard value={`${stats.weekCount} de 7`} label="Nesta semana" />
            <div className="hidden lg:flex"><StatCard value={stats.monthCount} label="Treinos no mês" /></div>
          </div>
          {today && <div className="lg:order-1"><MonthCalendar done={doneDays} today={today} /></div>}
          <div className="hidden flex-col gap-[18px] lg:order-3 lg:flex">
            <span className="t-rotulo text-white/70">Cartão de progresso</span>
            <ProgressCard info={shareInfo} />
            <CopyShareButton info={shareInfo} />
          </div>
          <button type="button" onClick={() => setIsShareOpen(true)} className="btn-ghost w-full lg:hidden">
            Compartilhar progresso
          </button>
        </div>
      </main>
    </>
  )

  // ── Treino em andamento ──────────────────────────────────
  const renderWorkoutTop = (label: string) => (
    <div className="flex flex-col gap-[12px]">
      <div className="flex items-center justify-between gap-[12px]">
        <IconButton icon="fechar" label="Sair do treino" onClick={exitWorkout} />
        <span className="t-rotulo text-center text-brand-orange">{label}</span>
        {voiceButton}
      </div>
      <div
        role="progressbar"
        aria-label="Progresso do treino"
        aria-valuemin={1}
        aria-valuemax={playlist.length}
        aria-valuenow={currentStepIndex + 1}
        className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10"
      >
        <div className="absolute inset-y-0 left-0 bg-brand-orange transition-[width] duration-300" style={{ width: `${((currentStepIndex + 1) / playlist.length) * 100}%` }} />
        {phaseBreaks.map(position => (
          <span key={position} className="absolute inset-y-0 w-[3px] bg-brand-dark" style={{ left: `${position * 100}%` }} />
        ))}
      </div>
    </div>
  )

  const renderControls = (label: string) => (
    <div className="flex w-full gap-[9px]">
      <IconButton icon="voltar" label="Voltar" large onClick={goBack} />
      <button type="button" onClick={goNext} className="btn-orange flex-1">{label}</button>
    </div>
  )

  const renderPlaying = () => {
    if (!currentItem) return null
    const next = playlist[currentStepIndex + 1]

    if (currentItem.type === 'rest') {
      const nextItem = playlist.slice(currentStepIndex + 1).find(item => item.type === 'exercise')
      const nextExercise = nextItem?.type === 'exercise' ? nextItem.exercise : null
      const nextAnimation = nextExercise ? getAnimation(nextExercise.id, character) : undefined
      return (
        <div className="page flex min-h-[100dvh] flex-col pb-[30px] pt-[18px] lg:pb-[48px]">
          {renderWorkoutTop('Descanso')}
          <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-between gap-[24px] pt-[36px] lg:justify-center lg:gap-[36px]">
            <Timer
              key={`rest-${currentStepIndex}`}
              durationSeconds={currentItem.duration}
              onComplete={goNext}
              autoStart={!restoredStep}
              showAdjustButtons={true}
            />
            {nextExercise && (
              <div className="card flex items-center gap-[15px] p-[15px]">
                {nextAnimation && <AnimationFrame animation={nextAnimation} className="h-[54px] w-[96px] shrink-0 rounded-[6px]" />}
                <div className="flex min-w-0 flex-col gap-[6px]">
                  <span className="t-rotulo text-white/50">A seguir</span>
                  <span className="t-subtitulo">{nextExercise.name}</span>
                  <span className="t-valor text-white/70">{plural(nextExercise.sets, 'série', 'séries')} · {setVolume(nextExercise)}</span>
                </div>
              </div>
            )}
            {renderControls('Pular descanso')}
          </div>
        </div>
      )
    }

    const exercise = currentItem.exercise
    const phaseIds = phaseExercises[currentItem.phase]
    const label = `${PHASE_LABEL[currentItem.phase]} · ${phaseIds.indexOf(exercise.id) + 1} de ${phaseIds.length}`
    const isTimeBased = exercise.type === 'time' && exercise.durationSeconds
    const volume = parseVolume(exercise.repsOrTime)
    const isLast = currentStepIndex === playlist.length - 1
    const actionLabel = isLast ? 'Concluir' : isTimeBased ? 'Próximo' : 'Feito'
    const nextLabel = !next ? 'Fim do treino' : next.type === 'rest' ? `Descanso de ${next.duration} s` : next.exercise.name

    return (
      <div className="page flex min-h-[100dvh] flex-col pb-[30px] pt-[18px] lg:pb-[48px]">
        {renderWorkoutTop(label)}
        <div className="flex flex-1 flex-col gap-[18px] pt-[18px] lg:grid lg:grid-cols-[1fr_432px] lg:items-center lg:gap-[72px] lg:pt-[48px]">
          <div className="flex flex-col gap-[18px] lg:gap-[24px]">
            <ExerciseDemonstration key={exercise.id} exercise={exercise} duringWorkout />
            <div className="flex flex-col items-center gap-[9px] text-center lg:items-start lg:text-left">
              <h1 className="t-titulo">{exercise.name}</h1>
              <p className="t-valor flex gap-[12px]">
                <span className="text-brand-orange">Série {currentItem.currentSet} de {exercise.sets}</span>
                <span className="text-white/70">{setVolume(exercise)}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col items-center gap-[18px] lg:flex-none lg:gap-[24px]">
            <div className="flex flex-1 items-center justify-center lg:flex-none">
            {isTimeBased ? (
              <Timer
                key={`ex-${currentStepIndex}`}
                durationSeconds={exercise.durationSeconds!}
                onComplete={goNext}
                onHalfTime={announceHalfTime}
                onFiveSeconds={announceFiveSeconds}
                autoStart={!restoredStep}
              />
            ) : (
              <div className="flex flex-col items-center gap-[6px] text-center">
                <span className="t-numero">{volume ? volume.amount : exercise.repsOrTime}</span>
                <span className="t-rotulo text-white/70">{volume?.extra ? `Repetições ${volume.extra}` : 'Repetições'}</span>
                <p className="t-corpo text-white/50">No seu ritmo. Toque em {actionLabel} quando terminar.</p>
              </div>
            )}
            </div>
            <div className="flex w-full flex-col gap-[12px]">
              <p className="flex items-center gap-[9px]">
                <span className="t-rotulo text-white/50">A seguir</span>
                <span className="t-destaque truncate text-white/70">{nextLabel}</span>
              </p>
              {renderControls(actionLabel)}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Salvando ─────────────────────────────────────────────
  const renderSaving = (pending: WorkoutDraft) => (
    <main className="page flex min-h-[100dvh] flex-col justify-center gap-[24px] py-[36px] md:max-w-[564px]">
      {isFinishing ? (
        <div className="flex flex-col items-center gap-[12px] text-center">
          <h1 className="t-titulo">Salvando treino</h1>
          <p role="status" className="t-corpo text-white/70">Confirmando o registro no seu histórico.</p>
          <span aria-hidden className="mt-[12px] flex h-[3px] w-[120px] justify-center overflow-hidden rounded-full bg-white/10">
            <span className="h-full w-[42px] animate-pulse bg-brand-orange" />
          </span>
        </div>
      ) : (
        <>
          <h1 className="t-titulo">{saveError ? 'Treino não salvo' : 'Treino pronto para salvar'}</h1>
          {saveError ? (
            <Notice tone="error">Não foi possível salvar. O treino continua aqui: confira a internet e tente de novo.</Notice>
          ) : (
            <p className="t-corpo text-white/70">Salve o treino para atualizar seu histórico.</p>
          )}
          <button type="button" onClick={() => void handleFinishDay(pending)} className="btn-orange w-full">
            {saveError ? 'Tentar de novo' : 'Salvar treino'}
          </button>
        </>
      )}
    </main>
  )

  // ── Treino concluído ─────────────────────────────────────
  const renderFinished = () => {
    const exerciseCount = new Set(playlist.flatMap(item => (item.type === 'exercise' ? [item.exercise.id] : []))).size
    const numbers: [number, string][] = [
      [getEstimatedWorkoutMinutes(playlist), 'minutos'],
      [exerciseCount, 'exercícios'],
      [stats.streak, stats.streak === 1 ? 'dia seguido' : 'dias seguidos'],
    ]
    return (
      <main className="page relative flex min-h-[100dvh] flex-col justify-center gap-[24px] py-[36px] lg:items-center">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <span className="flex size-[72px] items-center justify-center rounded-full bg-brand-orange">
            <Icon name="check" size={36} />
          </span>
          <h1 className="t-hero flex flex-col items-center lg:flex-row lg:gap-[18px]">
            <span>TREINO</span>
            <span className="text-brand-orange">CONCLUÍDO</span>
          </h1>
          <p className="t-corpo text-white/70">
            {currentFocus}, nível {levelConfig.label.toLowerCase()}. O treino foi salvo no seu histórico.
          </p>
        </div>
        <div className="card flex w-full justify-between p-[18px] lg:max-w-[528px] lg:px-[36px]">
          {numbers.map(([value, label]) => (
            <div key={label} className="flex flex-col items-center gap-[6px]">
              <span className="t-titulo">{value}</span>
              <span className="t-rotulo text-white/50">{label}</span>
            </div>
          ))}
        </div>
        <div className="card flex w-full flex-col gap-[15px] p-[18px] lg:hidden">
          <span className="t-rotulo text-white/50">Sua semana</span>
          <WeekStrip done={doneDays} today={today} />
        </div>
        <div className="flex w-full flex-col gap-[9px] lg:max-w-[528px] lg:flex-row">
          <button type="button" onClick={() => setIsShareOpen(true)} className="btn-ghost w-full lg:flex-1">
            Compartilhar
          </button>
          <button type="button" onClick={returnToOverview} className="btn-orange w-full lg:flex-1">
            Voltar ao painel
          </button>
        </div>
      </main>
    )
  }

  const showGlow = phase === 'finished' || (phase === 'overview' && view === 'painel')

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      {showGlow && <Glow className="-top-[120px] left-1/2 h-[180px] w-[300px] lg:-top-[210px] lg:h-[300px] lg:w-[600px]" />}

      {phase === 'overview' && view === 'painel' && renderAppBar()}
      {phase === 'overview' && view === 'painel' && renderOverview()}
      {phase === 'overview' && view === 'mes' && renderMonth()}
      {phase === 'playing' && renderPlaying()}
      {phase === 'saving' && draft && renderSaving(draft)}
      {phase === 'finished' && completion && renderFinished()}

      {isShareOpen && <ShareSheet info={shareInfo} onClose={() => setIsShareOpen(false)} />}
    </div>
  )
}
