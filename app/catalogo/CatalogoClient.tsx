'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  getWorkoutByFocusAndLevel,
  buildWorkoutPlaylist,
  getEstimatedWorkoutMinutes,
  getLevelConfig,
  Exercise,
  ExerciseGroup,
  WorkoutFocus,
  WorkoutLevel,
} from '@/lib/workouts'
import { ExerciseDemonstration } from '@/components/ExerciseDemonstration'

const FOCUSES: WorkoutFocus[] = ['Superiores', 'Inferiores', 'Cardio'];
const LEVELS: WorkoutLevel[] = [1, 2, 3];
const FOCUS_EMOJI: Record<WorkoutFocus, string> = {
  Superiores: '🏋️',
  Inferiores: '🦵',
  Cardio: '🏃',
};
const LEVEL_EMOJI: Record<number, string> = { 1: '🟢', 2: '🟡', 3: '🔴' };

export default function CatalogoClient() {
  const router = useRouter()
  const [activeFocus, setActiveFocus] = useState<WorkoutFocus>('Superiores')
  const [activeLevel, setActiveLevel] = useState<WorkoutLevel>(2)

  const currentDay = getWorkoutByFocusAndLevel(activeFocus, activeLevel)
  const levelConfig = getLevelConfig(activeLevel)

  const renderExerciseCard = (ex: Exercise) => (
    <div key={ex.id} className="glass-card p-4 sm:p-6 border border-brand-border flex flex-col md:flex-row gap-6 items-center hover:border-brand-orange/40 transition-colors">
      <div className="w-full md:w-80 shrink-0">
        <ExerciseDemonstration exercise={ex} />
      </div>
      <div className="flex-1 w-full space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-[12px]/[18px] font-mono text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded tracking-wider uppercase">
            ID: {ex.id}
          </span>
          <span className="text-[12px]/[18px] text-white/50 font-mono uppercase bg-white/5 px-2.5 py-1 rounded">
            {ex.type === 'time' ? '⏱️ Por Tempo' : '🔄 Por Repetições'}
          </span>
        </div>

        <h3 className="font-display text-[24px]/[33px] text-white tracking-wide">{ex.name}</h3>

        <div className="flex items-center gap-4 text-[15px]/[21px] font-mono text-white/70 bg-white/[0.02] p-3 rounded border border-white/5">
          <div><span className="text-white/40">Séries:</span> <strong className="text-white">{ex.sets}x</strong></div>
          <div className="w-px h-4 bg-white/10" />
          <div><span className="text-white/40">Volume/Meta:</span> <strong className="text-brand-orange">{ex.repsOrTime}</strong></div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3 items-center text-[12px]/[18px] border-t border-white/5">
          <span className="text-white/40 font-mono">YouTube Video ID:</span>
          <code className="bg-black/60 border border-white/10 px-2.5 py-1 rounded text-brand-orange font-mono select-all text-[15px]/[21px]">
            {ex.videoId}
          </code>
          <a
            href={`https://www.youtube.com/watch?v=${ex.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !px-3 !py-1.5 text-[12px]/[18px] ml-auto flex items-center gap-1.5 hover:text-brand-orange transition-colors"
          >
            <span>Assistir no YouTube</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </div>
  )

  const renderGroupSection = (title: string, groups: ExerciseGroup[]) => {
    if (groups.length === 0) return null
    const allExercises = groups.flatMap(g => g)
    return (
      <div className="space-y-4 mb-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-brand-orange" />
          <h3 className="font-display text-[18px]/[27px] sm:text-[21px]/[27px] uppercase tracking-widest text-white/90">{title}</h3>
          <span className="text-[12px]/[18px] font-mono text-white/40">({allExercises.length} exercícios)</span>
        </div>
        <div className="space-y-4">
          {allExercises.map(ex => renderExerciseCard(ex))}
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-brand-dark relative pb-20">
      <div className="fixed inset-0 bg-grid-pattern bg-grid opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-orange/[0.03] blur-[150px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="border-b border-brand-border sticky top-0 z-50 bg-brand-dark/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="text-white/40 hover:text-white text-[12px]/[18px] uppercase tracking-[0.15em] transition-colors flex items-center gap-1"
            >
              ← Voltar ao Painel
            </button>
          </div>
          <h1 className="brand-logo text-[18px]/[27px] sm:text-[21px]/[27px]">
            CALISTENIA<span className="text-brand-orange">369</span> <span className="text-[12px]/[18px] text-white/40 font-mono font-normal ml-2">/ CATÁLOGO DE VÍDEOS</span>
          </h1>
          <div className="w-24 text-right hidden sm:block">
            <span className="text-[12px]/[18px] font-mono text-brand-orange bg-brand-orange/10 px-2 py-1 rounded">ADMIN MODE</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10 animate-fade-in">

        {/* Banner de Instruções */}
        <div className="glass-card p-6 sm:p-8 border-l-4 border-l-brand-orange bg-brand-orange/[0.03] mb-10 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="text-[24px]/[33px] mt-0.5">⚙️</div>
            <div className="space-y-2">
              <h2 className="font-display text-[21px]/[27px] text-white tracking-wide">Registro & Auditoria Geral de Treinos</h2>
              <p className="text-[15px]/[24px] text-white/70 max-w-3xl">
                Aqui você pode auditar e gerenciar todos os treinos em um único ambiente, verificando a execução e se algum vídeo está incorreto.
              </p>
              <div className="pt-2 text-[12px]/[18px] font-mono text-white/80 bg-black/40 p-3 rounded border border-white/5">
                <span className="text-brand-orange font-bold">COMO EDITAR SEM GASTAR TOKENS COM IA:</span><br/>
                1. Abra o arquivo <code className="text-brand-orange bg-black/60 px-1.5 py-0.5 rounded">data/workouts.json</code> no seu editor de texto.<br/>
                2. Localize o exercício pelo ID (ex: <code className="text-white">s1_1</code>) ou pelo Nome.<br/>
                3. Altere o valor de <code className="text-white">&quot;videoId&quot;</code> para o novo código do YouTube. O app atualizará instantaneamente!
              </div>
            </div>
          </div>
        </div>

        {/* Tabs de Foco */}
        <div className="mb-6">
          <h3 className="text-[12px]/[18px] font-semibold text-white/40 uppercase tracking-[0.2em] mb-3">Foco do Treino</h3>
          <div className="flex gap-2">
            {FOCUSES.map(focus => {
              const isActive = focus === activeFocus;
              return (
                <button
                  key={focus}
                  onClick={() => setActiveFocus(focus)}
                  className={`px-4 py-3 rounded-lg font-mono text-[12px]/[18px] tracking-wider uppercase transition-all flex items-center gap-2 border ${
                    isActive
                      ? 'bg-brand-orange text-black border-brand-orange font-bold shadow-orange-glow'
                      : 'bg-white/[0.02] text-white/60 border-brand-border hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span>{FOCUS_EMOJI[focus]}</span>
                  <span className="font-display text-[15px]/[21px]">{focus}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tabs de Nível */}
        <div className="mb-8">
          <h3 className="text-[12px]/[18px] font-semibold text-white/40 uppercase tracking-[0.2em] mb-3">Nível</h3>
          <div className="flex gap-2">
            {LEVELS.map(level => {
              const config = getLevelConfig(level);
              const isActive = level === activeLevel;
              return (
                <button
                  key={level}
                  onClick={() => setActiveLevel(level)}
                  className={`px-4 py-3 rounded-lg font-mono text-[12px]/[18px] tracking-wider uppercase transition-all flex items-center gap-2 border ${
                    isActive
                      ? 'bg-brand-orange text-black border-brand-orange font-bold shadow-orange-glow'
                      : 'bg-white/[0.02] text-white/60 border-brand-border hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span>{LEVEL_EMOJI[level]}</span>
                  <span className="font-display text-[15px]/[21px]">{config.label}</span>
                  <span className={`text-[12px] leading-[15px] ${isActive ? 'text-black/60' : 'text-white/60'}`}>
                    ~{getEstimatedWorkoutMinutes(buildWorkoutPlaylist(getWorkoutByFocusAndLevel(activeFocus, level)))} min
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Header */}
        <div className="mb-8 pb-6 border-b border-brand-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="section-tag">Auditando</span>
            <h2 className="font-display text-[30px]/[36px] sm:text-[36px]/[42px] text-gradient-orange">
              {currentDay.title}
            </h2>
          </div>
          <div className="flex gap-4 font-mono text-[12px]/[18px] text-white/50 bg-white/[0.02] px-4 py-2 rounded border border-white/5">
            <div>Foco: <strong className="text-white">{currentDay.focus}</strong></div>
            <div>•</div>
            <div>Nível: <strong className="text-white">{levelConfig.label}</strong></div>
            <div>•</div>
            <div>Descanso: <strong className="text-white">{levelConfig.restBetweenSets}s / {levelConfig.restBetweenBlocks}s</strong></div>
          </div>
        </div>

        {/* Exercises Lists */}
        <div>
          {renderGroupSection('🔥 Aquecimento Inicial', currentDay.warmup)}
          {renderGroupSection('🏋️ Treino Principal', currentDay.exercises)}
          {renderGroupSection('🧘 Desalongamento / Resfriamento', currentDay.cooldown)}
        </div>

      </div>
    </main>
  )
}
