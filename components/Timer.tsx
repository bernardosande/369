'use client'

import { useEffect, useState, useRef } from 'react'

type TimerProps = {
  durationSeconds: number;
  onComplete?: () => void;
  onHalfTime?: () => void;
  onFiveSeconds?: () => void;
  autoStart?: boolean;
  showAdjustButtons?: boolean;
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

  const halfTimeSeconds = Math.floor(durationSeconds / 2)

  useEffect(() => {
    if (!isRunning || timeLeft === 0) return
    const timeout = window.setTimeout(() => setTimeLeft(seconds => Math.max(0, seconds - 1)), 1000)
    return () => window.clearTimeout(timeout)
  }, [isRunning, timeLeft])

  useEffect(() => {
    if (timeLeft === 0 && !hasCompleted.current) {
      hasCompleted.current = true
      setIsRunning(false)
      onComplete?.()
    }
    if (timeLeft === halfTimeSeconds && halfTimeSeconds > 5 && !hasCalledHalfTime.current) {
      hasCalledHalfTime.current = true
      onHalfTime?.()
    }
    if (timeLeft === 5 && durationSeconds > 10 && !hasCalledFiveSeconds.current) {
      hasCalledFiveSeconds.current = true
      onFiveSeconds?.()
    }
  }, [timeLeft, durationSeconds, halfTimeSeconds, onComplete, onHalfTime, onFiveSeconds])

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
    setTimeLeft(previous => Math.max(0, previous + seconds))
  }

  // Anel de 264 px com traço de 9 px, como no componente "Anel do timer" do Figma
  const size = 264
  const stroke = 9
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(1, timeLeft / Math.max(1, durationSeconds))
  const strokeDashoffset = circumference * (1 - progress)

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const hint = timeLeft === 0 ? 'Toque para repetir' : isRunning ? 'Toque para pausar' : 'Toque para continuar'

  return (
    <div className="flex flex-col items-center gap-[18px]">
      <button
        type="button"
        onClick={toggle}
        aria-label={`${formatTime(timeLeft)}. ${hint}`}
        className="relative flex size-[264px] shrink-0 flex-col items-center justify-center gap-[6px] rounded-full"
      >
        <svg className="absolute inset-0 -rotate-90" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
          <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} fill="none" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#FF4800"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-1000 ease-linear"
          />
        </svg>
        <span className="t-timer relative">{formatTime(timeLeft)}</span>
        <span className="t-rotulo relative text-white/50">{hint}</span>
      </button>

      {showAdjustButtons && (
        <div className="flex gap-[12px]">
          <button type="button" onClick={() => handleAddSeconds(-10)} className="btn-ghost" aria-label="Tirar 10 segundos do descanso">
            −10 s
          </button>
          <button type="button" onClick={() => handleAddSeconds(15)} className="btn-ghost" aria-label="Somar 15 segundos ao descanso">
            +15 s
          </button>
        </div>
      )}
    </div>
  )
}
