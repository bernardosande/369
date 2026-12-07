'use client'

import { useState } from 'react'
import type { Exercise } from '@/lib/workouts'
import { YouTubeEmbed } from './YouTubeEmbed'

const CADEMI_CLIPS: Record<string, string> = {
  s2_5: 'prancha-lateral.mp4',
  s2_6: 'prancha-lateral.mp4',
  s3_5: 'prancha-lateral.mp4',
  s3_6: 'prancha-lateral.mp4',
}

export function ExerciseDemonstration({ exercise }: { exercise: Exercise }) {
  const [failed, setFailed] = useState(false)
  const base = process.env.NEXT_PUBLIC_369_DEMO_BASE_URL?.trim()
  const clip = CADEMI_CLIPS[exercise.id]

  if (!base || !clip || failed) return <YouTubeEmbed videoId={exercise.videoId} />

  return (
    <figure>
      <video
        className="aspect-video w-full rounded-xl bg-black object-contain"
        aria-label={`Demonstração de ${exercise.name}`}
        controls
        muted
        loop
        playsInline
        preload="metadata"
        src={`${base.replace(/\/$/, '')}/${clip}`}
        onError={() => setFailed(true)}
      />
      <figcaption className="mt-[6px] text-[12px] leading-[18px] text-white/65">
        Demonstração de Fernando Cantarelli
      </figcaption>
    </figure>
  )
}
