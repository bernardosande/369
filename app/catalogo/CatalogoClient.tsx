'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  getWorkoutByFocusAndLevel,
  getLevelConfig,
  Exercise,
  ExerciseGroup,
  WorkoutFocus,
  WorkoutLevel,
} from '@/lib/workouts'
import { ExerciseDemonstration, getAnimation } from '@/components/ExerciseDemonstration'
import { AnimationFrame, ExerciseAnimation } from '@/components/ExerciseAnimation'
import { CHARACTER_OPTIONS } from '@/components/CharacterPicker'
import { IconButton, Logo } from '@/components/ui'
import { setCharacter, useCharacter } from '@/lib/character'
import { listVolume } from '@/lib/volume'

const FOCUSES: WorkoutFocus[] = ['Superiores', 'Inferiores', 'Cardio'];
const LEVELS: WorkoutLevel[] = [1, 2, 3];

// Todos os exercícios dos 9 treinos, cada um uma vez só, com os IDs em que ele aparece
const DAYS = FOCUSES.map(focus => LEVELS.map(level => getWorkoutByFocusAndLevel(focus, level)))
const ALL_IDS = new Map<string, Set<string>>()
const unique = (groups: ExerciseGroup[]): ExerciseGroup[] => [groups.flat().filter(ex => {
  const ids = ALL_IDS.get(ex.name)
  ALL_IDS.set(ex.name, (ids ?? new Set()).add(ex.id))
  return !ids
})]
const ALL_SECTIONS = [
  { title: 'Alongamento', groups: unique(DAYS.flat().flatMap(day => day.warmup)) },
  ...FOCUSES.map((focus, index) => ({ title: focus as string, groups: unique(DAYS[index].flatMap(day => day.exercises)) })),
  { title: 'Desalongamento', groups: unique(DAYS.flat().flatMap(day => day.cooldown)) },
]

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`t-rotulo rounded-[6px] border px-[9px] py-[9px] transition-colors lg:px-[15px] ${
        active ? 'border-brand-orange bg-brand-orange text-white' : 'border-brand-border bg-brand-gray text-white/70 hover:border-brand-border2'
      }`}
    >
      {label}
    </button>
  )
}

export default function CatalogoClient() {
  const router = useRouter()
  const [activeFocus, setActiveFocus] = useState<WorkoutFocus | null>(null) // null = todos
  const [activeLevel, setActiveLevel] = useState<WorkoutLevel>(2)
  const [openId, setOpenId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const character = useCharacter()

  const currentDay = activeFocus && getWorkoutByFocusAndLevel(activeFocus, activeLevel)
  const levelConfig = getLevelConfig(activeLevel)
  const sections: { title: string; groups: ExerciseGroup[] }[] = !currentDay ? ALL_SECTIONS : [
    { title: 'Alongamento', groups: currentDay.warmup },
    { title: 'Treino principal', groups: currentDay.exercises },
    { title: 'Desalongamento', groups: currentDay.cooldown },
  ].filter(section => section.groups.length > 0)
  const allExercises = sections.flatMap(section => section.groups.flat())
  const with3D = allExercises.filter(ex => getAnimation(ex.id, character)).length

  const renderExercise = (ex: Exercise) => {
    const animation = getAnimation(ex.id, character)
    const isOpen = openId === ex.id
    return (
      <li key={ex.id} className={`overflow-hidden rounded-[18px] border bg-brand-gray ${isOpen ? 'border-brand-border2 lg:col-span-full' : 'border-brand-border'}`}>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpenId(isOpen ? null : ex.id)}
          onPointerEnter={event => event.pointerType === 'mouse' && setHoverId(ex.id)}
          onPointerLeave={() => setHoverId(null)}
          className="flex w-full items-center gap-[15px] p-[12px] text-left lg:flex-col lg:items-stretch lg:gap-0 lg:p-0"
        >
          {isOpen ? null : animation ? (
            <span className="relative block h-[54px] w-[96px] shrink-0 overflow-hidden rounded-[9px] lg:aspect-video lg:h-auto lg:w-full lg:rounded-none">
              <AnimationFrame animation={animation} className="h-full w-full" />
              {hoverId === ex.id && (
                <span className="absolute inset-0">
                  <ExerciseAnimation bare animation={animation} name={ex.name} onError={() => setHoverId(null)} />
                </span>
              )}
            </span>
          ) : (
            <span className="t-rotulo flex h-[54px] w-[96px] shrink-0 items-center justify-center rounded-[9px] bg-brand-surface text-white/50 lg:aspect-video lg:h-auto lg:w-full lg:rounded-none">
              YouTube
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col gap-[6px] lg:gap-[12px] lg:px-[18px] lg:pb-[24px] lg:pt-[18px]">
            <span className="t-destaque lg:t-subtitulo">{ex.name}</span>
            <span className="flex flex-wrap items-center gap-[9px] lg:justify-between">
              {currentDay && <span className="t-valor text-white/70">{listVolume(ex)}</span>}
              <span
                className={`t-rotulo rounded-[6px] border px-[9px] py-[3px] ${
                  animation ? 'border-brand-orange/30 bg-brand-orange/[0.12] text-brand-orange' : 'border-brand-border text-white/50'
                }`}
              >
                {animation ? (animation.mirror ? '3D · espelhado' : '3D') : 'YouTube'}
              </span>
            </span>
          </span>
        </button>

        {isOpen && (
          <div className="flex flex-col gap-[18px] border-t border-brand-border p-[12px] lg:grid lg:grid-cols-[576px_1fr] lg:items-start lg:gap-[36px] lg:p-[24px]">
            <ExerciseDemonstration key={ex.id} exercise={ex} />
            <dl className="flex flex-col gap-[12px]">
              {[
                ['ID', currentDay ? ex.id : [...ALL_IDS.get(ex.name)!].join(', ')],
                ['Tipo', ex.type === 'time' ? 'Por tempo' : 'Por repetições'],
                ...(currentDay ? [['Volume', `${ex.sets} × ${ex.repsOrTime}`]] : []),
                ['Vídeo do YouTube', ex.videoId],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-[12px] border-b border-brand-border pb-[12px]">
                  <dt className="t-rotulo text-white/50">{label}</dt>
                  <dd className="t-valor select-all normal-case">{value}</dd>
                </div>
              ))}
              <a
                href={`https://www.youtube.com/watch?v=${ex.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full"
              >
                Assistir no YouTube
              </a>
              <p className="t-corpo text-white/50">
                Para trocar o vídeo, edite o videoId deste exercício em data/workouts.json.
              </p>
            </dl>
          </div>
        )}
      </li>
    )
  }

  return (
    <div className="min-h-[100dvh]">
      <div className="lg:border-b lg:border-brand-border">
        <header className="page flex items-center justify-between pt-[18px] lg:pt-0">
          <IconButton icon="voltar" label="Voltar ao painel" onClick={() => router.push('/dashboard')} />
          <Logo />
          <span className="t-rotulo rounded-[6px] border border-brand-orange/30 bg-brand-orange/[0.12] px-[9px] py-[3px] text-brand-orange">Admin</span>
        </header>
      </div>

      <main className="page flex flex-col gap-[24px] pb-[48px] pt-[24px] lg:gap-[36px] lg:pb-[96px] lg:pt-[60px]">
        <div className="flex flex-col gap-[24px] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-[6px]">
            <span className="t-rotulo text-brand-orange">{activeFocus ? `${activeFocus} · ${levelConfig.label}` : 'Todos os treinos'}</span>
            <h1 className="t-titulo lg:t-hero lg:uppercase">Catálogo</h1>
          </div>
          <div className="flex flex-col gap-[12px] lg:items-end">
            <div role="group" aria-label="Personagem 3D" className="flex flex-wrap gap-[9px] lg:justify-end">
              {CHARACTER_OPTIONS.map(({ id, label }) => (
                <Chip key={id} label={label} active={id === character} onClick={() => setCharacter(id)} />
              ))}
            </div>
            <div role="group" aria-label="Treino" className="flex flex-wrap gap-[9px] lg:justify-end">
              <Chip label="Todos" active={!activeFocus} onClick={() => { setActiveFocus(null); setOpenId(null) }} />
              {FOCUSES.map(focus => (
                <Chip key={focus} label={focus} active={focus === activeFocus} onClick={() => { setActiveFocus(focus); setOpenId(null) }} />
              ))}
            </div>
            {activeFocus && (
              <div role="group" aria-label="Nível" className="flex flex-wrap gap-[9px] lg:justify-end">
                {LEVELS.map(level => (
                  <Chip key={level} label={getLevelConfig(level).label} active={level === activeLevel} onClick={() => { setActiveLevel(level); setOpenId(null) }} />
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="t-rotulo text-white/50">
          {allExercises.length} exercícios · {with3D} com animação 3D{currentDay && ` · descanso de ${levelConfig.restBetweenSets} s e ${levelConfig.restBetweenBlocks} s`}
        </p>

        {sections.map(section => (
          <section key={section.title} className="flex flex-col gap-[12px]">
            <div className="t-rotulo flex justify-between">
              <span className="text-brand-orange">{section.title}</span>
              <span className="text-white/50">{section.groups.flat().length}</span>
            </div>
            <ul className="flex flex-col gap-[12px] lg:grid lg:grid-cols-3 lg:gap-[24px]">
              {section.groups.flat().map(renderExercise)}
            </ul>
          </section>
        ))}
      </main>
    </div>
  )
}
