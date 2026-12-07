'use client'

import { useState } from 'react'
import { Icon } from './ui'

// O vídeo só carrega quando o aluno toca no play.
export function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  if (!playing) {
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Ver o vídeo de demonstração: ${title}`}
        className="flex aspect-video w-full flex-col items-center justify-center gap-[12px] rounded-[18px] border border-brand-border bg-brand-gray transition-colors hover:border-brand-border2"
      >
        <span className="flex size-[57px] items-center justify-center rounded-full bg-brand-orange">
          <Icon name="play" />
        </span>
        <span className="t-rotulo text-white/50">Vídeo de demonstração</span>
      </button>
    )
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[18px] border border-brand-border bg-brand-gray">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&controls=1&autoplay=1`}
        title={`Vídeo de demonstração: ${title}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
