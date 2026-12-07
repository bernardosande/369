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

function frameAt(animation: Animation3D, seconds: number) {
  if (animation.hold) {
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
  onError,
}: {
  animation: Animation3D
  name: string
  onError: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onErrorRef = useRef(onError)
  onErrorRef.current = onError

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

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
          draw(frameAt(animation, (now - start) / 1000))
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
  }, [animation])

  return (
    <figure>
      <canvas
        ref={canvasRef}
        width={576}
        height={324}
        role="img"
        aria-label={`Animação 3D: ${name}`}
        className="aspect-video w-full rounded-xl bg-brand-surface"
        style={animation.mirror ? { transform: 'scaleX(-1)' } : undefined}
      />
      <figcaption className="mt-[6px] text-[12px] leading-[18px] text-white/65">Animação 3D</figcaption>
    </figure>
  )
}
