'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { useState, useMemo, useEffect } from 'react';
import {
  getWorkoutByDay,
  buildWorkoutPlaylist,
  getLevelConfig,
  getFocusForDay,
  ExerciseGroup,
  WorkoutLevel,
} from '@/lib/workouts';
import { YouTubeEmbed } from '@/components/YouTubeEmbed';
import { Timer } from '@/components/Timer';
import { ConsistencyCalendar } from '@/components/ConsistencyCalendar';
import { soundEffects } from '@/lib/audio';
import {
  speak,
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
}

type Props = {
  user: User
  profile: Profile | null
}

type Phase = 'overview' | 'playing' | 'finished'

// ─── Level Selector ────────────────────────────────────────
const LEVEL_OPTIONS: { level: WorkoutLevel; emoji: string; color: string; border: string; bg: string; glow: string }[] = [
  { level: 1, emoji: '🟢', color: 'text-green-400', border: 'border-green-500/40', bg: 'bg-green-500/10', glow: 'shadow-[0_0_20px_rgba(34,197,94,0.15)]' },
  { level: 2, emoji: '🟡', color: 'text-yellow-400', border: 'border-yellow-500/40', bg: 'bg-yellow-500/10', glow: 'shadow-[0_0_20px_rgba(234,179,8,0.15)]' },
  { level: 3, emoji: '🔴', color: 'text-red-400', border: 'border-red-500/40', bg: 'bg-red-500/10', glow: 'shadow-[0_0_20px_rgba(239,68,68,0.15)]' },
];

// ─── Component ─────────────────────────────────────────────
export default function DashboardClient({ user, profile }: Props) {
  const supabase = createClient()
  const router = useRouter()

  const [phase, setPhase] = useState<Phase>('overview')
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isFinishing, setIsFinishing] = useState(false)
  const [selectedLevel, setSelectedLevel] = useState<WorkoutLevel>(2)
  const [isVoiceMutedState, setIsVoiceMutedState] = useState(getVoiceMuted())
  const [completedDates, setCompletedDates] = useState<string[]>([])

  // ── Data ─────────────────────────────────────────────────
  const currentDayIndex = profile?.current_day_index || 1
  const currentFocus = useMemo(() => getFocusForDay(currentDayIndex), [currentDayIndex])
  const workoutDay = useMemo(() => getWorkoutByDay(currentDayIndex, selectedLevel), [currentDayIndex, selectedLevel])
  const playlist = useMemo(() => buildWorkoutPlaylist(workoutDay, selectedLevel), [workoutDay, selectedLevel])
  const levelConfig = useMemo(() => getLevelConfig(selectedLevel), [selectedLevel])

  const currentItem = playlist[currentStepIndex]

  // Busca histórico de treinos concluídos no Supabase
  useEffect(() => {
    if (!profile?.id) return;
    const fetchLogs = async () => {
      const { data } = await supabase
        .from('cali_workout_logs')
        .select('completed_at')
        .eq('profile_id', profile.id);

      if (data) {
        setCompletedDates(data.map(d => d.completed_at));
      }
    };
    fetchLogs();
  }, [profile?.id, supabase, phase]);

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

  const handleFinishDay = async () => {
    if (!profile) return
    setIsFinishing(true)
    await supabase.from('cali_workout_logs').insert({
      profile_id: profile.id,
      day_index: currentDayIndex,
    })
    await supabase.from('cali_profiles').update({
      current_day_index: currentDayIndex + 1
    }).eq('id', profile.id)

    setPhase('overview')
    setCurrentStepIndex(0)
    setIsFinishing(false)
    router.refresh()
  }

  const goNext = () => {
    if (currentItem?.type === 'exercise') {
      soundEffects.playFinish();
    }
    if (currentStepIndex < playlist.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      announceWorkoutComplete();
      setPhase('finished');
    }
  };

  const goBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    } else {
      setPhase('overview');
    }
  };

  const startWorkout = () => {
    soundEffects.playStart();
    setPhase('playing');
    setCurrentStepIndex(0);
  };

  // ── Onboarding Redirect ──────────────────────────────────
  if (!profile || !profile.full_name) {
    return (
      <main className="min-h-screen bg-brand-dark flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-brand-orange/[0.05] blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-lg text-center relative z-10">
          <span className="section-tag opacity-0 animate-fade-up">Bem-vindo</span>
          <h2 className="font-display text-6xl sm:text-7xl mb-5 leading-[0.9] opacity-0 animate-fade-up-delay">
            VAMOS<br/><span className="text-gradient-orange">COMEÇAR</span>
          </h2>
          <button onClick={() => router.push('/onboarding')} className="btn-orange inline-block opacity-0 animate-fade-up-delay2">
            Configurar Perfil
          </button>
        </div>
      </main>
    )
  }

  const calculateEstimatedTime = () => {
    let totalSeconds = 0
    playlist.forEach(item => {
      if (item.type === 'rest') {
        totalSeconds += item.duration
      } else {
        if (item.exercise.type === 'time' && item.exercise.durationSeconds) {
          totalSeconds += item.exercise.durationSeconds
        } else {
          totalSeconds += 45
        }
      }
    })
    return Math.ceil(totalSeconds / 60)
  }

  // ── Focus Emoji Helper ──────────────────────────────────
  const focusEmoji = currentFocus === 'Superiores' ? '🏋️' : currentFocus === 'Inferiores' ? '🦵' : '🏃';

  // ── Render Helpers ───────────────────────────────────────
  const renderLevelSelector = () => {
    return (
      <div className="mb-8">
        <h3 className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.2em] mb-3">Escolha seu nível de hoje</h3>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {LEVEL_OPTIONS.map(opt => {
            const config = getLevelConfig(opt.level);
            const isSelected = selectedLevel === opt.level;
            return (
              <button
                key={opt.level}
                type="button"
                onClick={() => setSelectedLevel(opt.level)}
                className={`relative p-3 sm:p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  isSelected
                    ? `${opt.border} ${opt.bg} ${opt.glow} scale-[1.02]`
                    : 'border-brand-border bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                )}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-base">{opt.emoji}</span>
                  <span className={`font-display text-sm sm:text-base tracking-wide ${isSelected ? opt.color : 'text-white/70'}`}>
                    {config.label}
                  </span>
                </div>
                <div className={`text-[10px] sm:text-xs font-mono ${isSelected ? 'text-white/60' : 'text-white/30'}`}>
                  ~{config.targetMinutes} min
                </div>
                <p className={`text-[9px] sm:text-[10px] mt-1 leading-tight ${isSelected ? 'text-white/50' : 'text-white/20'}`}>
                  {config.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderOverview = () => {
    const estimatedMinutes = calculateEstimatedTime()

    const renderGroupList = (groups: ExerciseGroup[]) => {
      return groups.flatMap(g => g).map(ex => (
        <li key={ex.id} className="text-sm text-white/70 flex justify-between">
          <span>{ex.name}</span>
          <span className="font-mono text-white/30 text-xs">{ex.sets}x {ex.repsOrTime}</span>
        </li>
      ))
    }

    return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10 animate-fade-in">
      <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="section-tag">{focusEmoji} Treino de Hoje</span>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.1] text-gradient-orange">
            {currentFocus}
          </h2>
        </div>
        <div className="flex sm:flex-col gap-6 sm:gap-0 sm:text-right pb-1">
          <div>
            <div className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Duração Est.</div>
            <div className="text-white/80 font-mono text-sm">~{estimatedMinutes} min</div>
          </div>
          <div className="sm:mt-3">
            <div className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Dia atual</div>
            <div className="text-white/80 font-mono text-sm">Dia {currentDayIndex}</div>
          </div>
        </div>
      </div>

      {/* Calendário de Consistência & Streak */}
      <ConsistencyCalendar
        completedDates={completedDates}
        profileName={profile.full_name || 'Aluno'}
        currentDayIndex={currentDayIndex}
        currentFocus={currentFocus}
        selectedLevelName={levelConfig.label}
      />

      {renderLevelSelector()}

      <div className="glass-card overflow-hidden mb-8">
        <div className="p-4 sm:p-6 bg-white/[0.02] border-b border-brand-border">
          <h3 className="font-display text-xl tracking-wide mb-1">{workoutDay.title}</h3>
          <p className="text-white/40 text-xs">
            Descanso: {levelConfig.restBetweenSets}s entre séries · {levelConfig.restBetweenBlocks}s entre blocos
          </p>
        </div>
        <div className="p-4 sm:p-6 space-y-6">
          {workoutDay.warmup.length > 0 && (
            <div>
              <h4 className="text-[11px] font-semibold text-brand-orange uppercase tracking-[0.2em] mb-3">Alongamento Inicial</h4>
              <ul className="space-y-2">{renderGroupList(workoutDay.warmup)}</ul>
            </div>
          )}

          <div>
            <h4 className="text-[11px] font-semibold text-brand-orange uppercase tracking-[0.2em] mb-3">Treino Principal</h4>
            <ul className="space-y-2">{renderGroupList(workoutDay.exercises)}</ul>
          </div>

          {workoutDay.cooldown.length > 0 && (
            <div>
              <h4 className="text-[11px] font-semibold text-brand-orange uppercase tracking-[0.2em] mb-3">Desalongamento</h4>
              <ul className="space-y-2">{renderGroupList(workoutDay.cooldown)}</ul>
            </div>
          )}
        </div>
      </div>

      <button onClick={startWorkout}
              className="btn-orange w-full text-center block text-[14px] py-4 shadow-orange-glow">
        INICIAR TREINO →
      </button>
    </div>
    )
  }

  const renderTimelineBars = () => {
    return (
      <div className="flex gap-1 mb-4">
        {playlist.map((item, idx) => (
          <div
            key={idx}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx < currentStepIndex ? 'bg-brand-orange' :
              idx === currentStepIndex ? 'bg-white' : 'bg-white/10'
            }`}
          />
        ))}
      </div>
    )
  }

  const renderPlaying = () => {
    if (!currentItem) return null

    let phaseName = 'TREINO'
    if (currentItem.phase === 'warmup') phaseName = 'ALONGAMENTO'
    if (currentItem.phase === 'cooldown') phaseName = 'DESALONGAMENTO'

    if (currentItem.type === 'rest') {
      return (
        <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-12 relative z-10 animate-fade-in flex flex-col min-h-[85vh] sm:min-h-[80vh]">
          {renderTimelineBars()}

          <div className="text-center mt-10 mb-8 flex-1 flex flex-col items-center justify-center">
            <h3 className="text-white/50 uppercase tracking-[0.2em] text-xs font-semibold mb-6">Descanso</h3>

            <div className="scale-125 mb-8">
              <Timer
                key={`rest-${currentStepIndex}`}
                durationSeconds={currentItem.duration}
                onComplete={goNext}
                autoStart={true}
                showAdjustButtons={true}
              />
            </div>

            {currentItem.nextExerciseName && (
              <div className="bg-white/5 border border-brand-border rounded-xl p-5 w-full max-w-sm text-center">
                <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Próximo</p>
                <p className="font-display text-xl text-white">{currentItem.nextExerciseName}</p>
              </div>
            )}
          </div>

          <div className="mt-auto grid grid-cols-2 gap-2 sm:gap-3">
            <button onClick={goBack} className="btn-ghost !px-2 py-4 text-[10px] sm:text-[12px]">
              ← Voltar
            </button>
            <button onClick={goNext} className="btn-orange !px-2 py-4 text-[10px] sm:text-[12px]">
              Pular Descanso →
            </button>
          </div>
        </div>
      )
    }

    const currentExercise = currentItem.exercise
    const isTimeBased = currentExercise.type === 'time' && currentExercise.durationSeconds

    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-12 relative z-10 animate-fade-in flex flex-col min-h-[85vh] sm:min-h-[80vh]">
        {renderTimelineBars()}

        <div className="mb-4 sm:mb-6 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-orange border border-brand-orange/30 bg-brand-orange/10 px-3 py-1 rounded-full">
            {phaseName}
          </span>
        </div>

        <div className="mb-6 shadow-card rounded-xl">
          <YouTubeEmbed videoId={currentExercise.videoId} />
        </div>

        <div className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">{currentExercise.name}</h2>
          <div className="flex items-center justify-center gap-3">
            <span className="text-brand-orange font-mono text-lg">Série {currentItem.currentSet} de {currentExercise.sets}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-border"></span>
            <span className="text-white/60 uppercase tracking-wider text-sm">{currentExercise.repsOrTime}</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center mb-8">
          {isTimeBased ? (
            <Timer
              key={`ex-${currentStepIndex}`}
              durationSeconds={currentExercise.durationSeconds!}
              onComplete={goNext}
              onHalfTime={announceHalfTime}
              onFiveSeconds={announceFiveSeconds}
              autoStart={true}
            />
          ) : (
            <div className="w-32 h-32 rounded-full border-4 border-white/5 flex items-center justify-center">
              <span className="text-white/20 uppercase tracking-widest text-[10px] text-center px-4">
                Faça as<br/>repetições<br/>no seu tempo
              </span>
            </div>
          )}
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2 sm:gap-3">
          <button onClick={goBack} className="btn-ghost !px-2 py-4 text-[10px] sm:text-[12px]">
            ← Voltar
          </button>
          <button onClick={goNext} className="btn-orange !px-2 py-4 text-[10px] sm:text-[12px]">
            {currentStepIndex === playlist.length - 1 ? 'Concluir →' : 'Próximo →'}
          </button>
        </div>
      </div>
    )
  }

  const renderFinished = () => (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-12 relative z-10 text-center animate-fade-in flex flex-col items-center justify-center min-h-[85vh]">
      <div className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(34,197,94,0.2)]">
        <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5"/>
        </svg>
      </div>

      <h2 className="font-display text-5xl sm:text-6xl leading-[0.9] mb-3">
        TREINO <span className="text-gradient-orange">CONCLUÍDO</span>
      </h2>
      <p className="text-white/40 mb-8 text-sm max-w-xs mx-auto">
        Excelente trabalho! Seu progresso foi contabilizado com sucesso.
      </p>

      {/* Calendário & Modal de Compartilhamento automático no término */}
      <div className="w-full mb-8">
        <ConsistencyCalendar
          completedDates={[...completedDates, new Date().toISOString()]}
          profileName={profile.full_name || 'Aluno'}
          currentDayIndex={currentDayIndex}
          currentFocus={currentFocus}
          selectedLevelName={levelConfig.label}
          autoOpenShareModal={true}
        />
      </div>

      <button
        onClick={handleFinishDay}
        disabled={isFinishing}
        className="btn-orange w-full py-4 text-[13px] shadow-orange-glow"
      >
        {isFinishing ? 'Salvando...' : 'SALVAR E RETORNAR AO PAINEL'}
      </button>
    </div>
  )

  return (
    <main className="min-h-screen bg-brand-dark relative">
      <div className="fixed inset-0 bg-grid-pattern bg-grid opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-orange/[0.03] blur-[150px] rounded-full pointer-events-none" />

      {phase === 'overview' && (
        <header className="border-b border-brand-border sticky top-0 z-50 bg-brand-dark/90 backdrop-blur-xl animate-fade-in">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <h1 className="brand-logo text-xl">
              CALISTENIA<span className="text-brand-orange">369</span>
            </h1>
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handleToggleVoice}
                className={`text-xs font-mono px-2.5 py-1 rounded border transition-colors flex items-center gap-1.5 ${
                  !isVoiceMutedState
                    ? 'border-brand-orange/30 bg-brand-orange/10 text-brand-orange'
                    : 'border-white/10 bg-white/5 text-white/40'
                }`}
                title={!isVoiceMutedState ? 'Voz do treino ativada' : 'Voz do treino mutada'}
              >
                <span>{!isVoiceMutedState ? '🔊' : '🔇'}</span>
                <span className="hidden sm:inline">{!isVoiceMutedState ? 'Voz On' : 'Voz Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => router.push('/catalogo')}
                className="text-brand-orange/80 hover:text-brand-orange text-xs uppercase tracking-[0.15em] transition-colors border border-brand-orange/20 hover:border-brand-orange/40 bg-brand-orange/5 px-2.5 py-1 rounded font-mono"
              >
                📋 Catálogo
              </button>
              <span className="text-white/30 text-xs hidden sm:block">{profile.full_name}</span>
              <button onClick={handleLogout} className="text-white/25 text-[11px] hover:text-white/60 transition-colors uppercase tracking-[0.15em] ml-1">Sair</button>
            </div>
          </div>
        </header>
      )}

      {phase === 'overview' && renderOverview()}
      {phase === 'playing' && renderPlaying()}
      {phase === 'finished' && renderFinished()}

    </main>
  )
}
