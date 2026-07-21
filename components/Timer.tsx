'use client'

import { useEffect, useState, useRef } from 'react'

type TimerProps = {
  durationSeconds: number;
  onComplete?: () => void;
  onHalfTime?: () => void;
  onFiveSeconds?: () => void;
  autoStart?: boolean;
  showAdjustButtons?: boolean;
  onAddSeconds?: (seconds: number) => void;
};

export function Timer({
  durationSeconds,
  onComplete,
  onHalfTime,
  onFiveSeconds,
  autoStart = true,
  showAdjustButtons = false,
}: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);

  const hasCompleted = useRef(false);
  const hasCalledHalfTime = useRef(false);
  const hasCalledFiveSeconds = useRef(false);

  useEffect(() => {
    setTimeLeft(durationSeconds);
    setIsRunning(autoStart);
    hasCompleted.current = false;
    hasCalledHalfTime.current = false;
    hasCalledFiveSeconds.current = false;
  }, [durationSeconds, autoStart]);

  const halfTimeSeconds = Math.floor(durationSeconds / 2);

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const next = prev - 1;

          // Evento de Metade do tempo
          if (next === halfTimeSeconds && halfTimeSeconds > 5 && !hasCalledHalfTime.current) {
            hasCalledHalfTime.current = true;
            onHalfTime?.();
          }

          // Evento de 5 segundos restantes
          if (next === 5 && durationSeconds > 10 && !hasCalledFiveSeconds.current) {
            hasCalledFiveSeconds.current = true;
            onFiveSeconds?.();
          }

          if (next <= 0) {
            setIsRunning(false)
            if (!hasCompleted.current) {
              hasCompleted.current = true
              onComplete?.()
            }
            return 0
          }
          return next
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, durationSeconds, halfTimeSeconds, onComplete, onHalfTime, onFiveSeconds])

  const toggle = () => {
    if (timeLeft === 0) {
      setTimeLeft(durationSeconds)
      hasCompleted.current = false
      hasCalledHalfTime.current = false
      hasCalledFiveSeconds.current = false
    }
    setIsRunning(!isRunning)
  }

  const handleAddSeconds = (seconds: number) => {
    setTimeLeft(prev => Math.max(1, prev + seconds));
    if (seconds < 0 && timeLeft <= Math.abs(seconds)) {
      setIsRunning(false);
      if (!hasCompleted.current) {
        hasCompleted.current = true;
        onComplete?.();
      }
    }
  };

  const radius = 60
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (timeLeft / Math.max(1, durationSeconds)) * circumference

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-40 h-40 flex items-center justify-center cursor-pointer group" onClick={toggle}>
        {/* Fundo do círculo */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-white/10"
          />
          {/* Círculo animado */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="text-brand-orange transition-all duration-1000 ease-linear"
          />
        </svg>

        {/* Texto do tempo */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <span className="font-display text-4xl text-white tracking-wide">
            {formatTime(timeLeft)}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-white/40 mt-1 flex items-center gap-1 group-hover:text-brand-orange transition-colors">
            {timeLeft === 0 ? 'Repetir' : isRunning ? 'Pausar' : 'Iniciar'}
          </span>
        </div>
      </div>

      {/* Botões de Ajuste Dinâmico (+15s / -10s) */}
      {showAdjustButtons && (
        <div className="flex items-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => handleAddSeconds(-10)}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white font-mono text-xs transition-all active:scale-95 flex items-center gap-1"
            title="Reduzir 10 segundos"
          >
            <span>⚡ -10s</span>
          </button>

          <button
            type="button"
            onClick={() => handleAddSeconds(15)}
            className="px-3 py-1.5 rounded-lg bg-brand-orange/10 hover:bg-brand-orange/20 border border-brand-orange/30 text-brand-orange font-mono text-xs transition-all active:scale-95 flex items-center gap-1"
            title="Adicionar 15 segundos de descanso"
          >
            <span>+15s ⏱️</span>
          </button>
        </div>
      )}
    </div>
  )
}
