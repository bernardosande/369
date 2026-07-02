'use client'

import { useEffect, useState, useRef } from 'react'

type TimerProps = {
  durationSeconds: number;
  onComplete?: () => void;
  autoStart?: boolean;
};

export function Timer({ durationSeconds, onComplete, autoStart = true }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  
  // Ref para controlar chamadas repetidas do onComplete
  const hasCompleted = useRef(false);

  useEffect(() => {
    // Reset quando a duration muda (mudou de exercício)
    setTimeLeft(durationSeconds);
    setIsRunning(autoStart);
    hasCompleted.current = false;
  }, [durationSeconds, autoStart]);

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false)
            if (!hasCompleted.current) {
              hasCompleted.current = true
              onComplete?.()
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, onComplete])

  const toggle = () => {
    if (timeLeft === 0) {
      setTimeLeft(durationSeconds)
      hasCompleted.current = false
    }
    setIsRunning(!isRunning)
  }

  const radius = 60
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (timeLeft / durationSeconds) * circumference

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
    </div>
  )
}
