'use client'

import { useEffect, useRef } from 'react'

// Cada animação tem 96 quadros em 6 folhas de 4 × 4 (576 × 324 por quadro):
// 0–23 entrada, 24–71 movimento, 72–95 saída.
export type Animation3D = {
  sheet: string
  hold: boolean
  pace: number
  mirror?: boolean
}

const SHEETS = 6
const PER_SHEET = 16
const COLUMNS = 4
const ENTRY_SECONDS = 1
const EXIT_SECONDS = 1

function frameAt(animation: Animation3D, seconds: number, duringWorkout: boolean) {
  if (animation.hold && !duringWorkout) {
    const cycle = ENTRY_SECONDS + animation.pace + EXIT_SECONDS
    const t = seconds % cycle
    if (t < ENTRY_SECONDS) return Math.floor((24 * t) / ENTRY_SECONDS)
    if (t < ENTRY_SECONDS + animation.pace) return 24 + Math.floor((48 * (t - ENTRY_SECONDS)) / animation.pace)
    return 72 + Math.floor((24 * (t - ENTRY_SECONDS - animation.pace)) / EXIT_SECONDS)
  }
  if (seconds < ENTRY_SECONDS) return Math.floor((24 * seconds) / ENTRY_SECONDS)
  const progress = ((seconds - ENTRY_SECONDS) % animation.pace) / animation.pace
  return 24 + Math.floor(48 * progress)
}

export function ExerciseAnimation({
  animation,
  name,
  duringWorkout = false,
  bare = false,
  onError,
}: {
  animation: Animation3D
  name: string
  duringWorkout?: boolean
  bare?: boolean // só o movimento, sem moldura nem etiqueta
  onError: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onErrorRef = useRef(onError)
  onErrorRef.current = onError

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) {
      onErrorRef.current()
      return
    }

    let cancelled = false
    let request = 0
    let lastFrame = -1
    const sheets = Array.from({ length: SHEETS }, (_, index) => {
      const image = new Image()
      image.src = `/3d/${animation.sheet}-${index}.webp`
      return image
    })

    const draw = (frame: number) => {
      if (frame === lastFrame) return
      const sheet = sheets[Math.floor(frame / PER_SHEET)]
      const tile = frame % PER_SHEET
      const width = sheet.naturalWidth / COLUMNS
      const height = sheet.naturalHeight / (PER_SHEET / COLUMNS)
      context.drawImage(sheet, (tile % COLUMNS) * width, Math.floor(tile / COLUMNS) * height, width, height, 0, 0, canvas.width, canvas.height)
      lastFrame = frame
    }

    Promise.all(sheets.map((sheet) => sheet.decode()))
      .then(() => {
        if (cancelled) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          draw(48)
          return
        }
        const start = performance.now()
        const tick = (now: number) => {
          draw(frameAt(animation, (now - start) / 1000, duringWorkout))
          request = requestAnimationFrame(tick)
        }
        request = requestAnimationFrame(tick)
      })
      .catch(() => {
        if (!cancelled) onErrorRef.current()
      })

    return () => {
      cancelled = true
      cancelAnimationFrame(request)
    }
  }, [animation, duringWorkout])

  const canvas = (
    <canvas
      ref={canvasRef}
      width={576}
      height={324}
      role="img"
      aria-label={`Animação 3D: ${name}`}
      className="block aspect-video w-full"
      style={animation.mirror ? { transform: 'scaleX(-1)' } : undefined}
    />
  )
  if (bare) return canvas

  return (
    <figure className="relative overflow-hidden rounded-[18px] bg-brand-gray">
      {canvas}
      <figcaption className="t-rotulo absolute bottom-[12px] left-[12px] rounded-[6px] bg-brand-dark px-[9px] py-[3px]">
        Animação 3D
      </figcaption>
    </figure>
  )
}

// Quadro parado da animação (quadro 48, o meio do movimento), para miniaturas
export function AnimationFrame({ animation, className = '' }: { animation: Animation3D; className?: string }) {
  return (
    <span
      aria-hidden
      className={`block bg-brand-gray bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(/3d/${animation.sheet}-${Math.floor(48 / PER_SHEET)}.webp)`,
        backgroundSize: `${COLUMNS * 100}% ${(PER_SHEET / COLUMNS) * 100}%`,
        backgroundPosition: '0% 0%',
        transform: animation.mirror ? 'scaleX(-1)' : undefined,
      }}
    />
  )
}
