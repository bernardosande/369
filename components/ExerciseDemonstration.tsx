'use client'

import { useState } from 'react'
import type { Exercise } from '@/lib/workouts'
import { ExerciseAnimation, type Animation3D } from './ExerciseAnimation'
import { YouTubeEmbed } from './YouTubeEmbed'

const HIGH_PLANK: Animation3D = { sheet: 'high', hold: true, pace: 20 }
const FOREARM_PLANK: Animation3D = { sheet: 'fore', hold: true, pace: 15 }
const KNEE_PLANK: Animation3D = { sheet: 'kneeplank', hold: true, pace: 15 }
const SIDE_PLANK: Animation3D = { sheet: 'side', hold: true, pace: 15 }
const CLIMBER: Animation3D = { sheet: 'climber', hold: false, pace: 1.4 }
const HEEL_TOUCH: Animation3D = { sheet: 'heels', hold: false, pace: 3 }

// Exercícios com animação 3D própria. Os demais continuam no vídeo do YouTube.
const ANIMATIONS: Record<string, Animation3D> = {
  s1_3: KNEE_PLANK,
  s2_3: HIGH_PLANK,
  s3_3: HIGH_PLANK,
  s2_4: FOREARM_PLANK,
  s3_4: FOREARM_PLANK,
  s2_5: SIDE_PLANK,
  s3_5: SIDE_PLANK,
  s2_6: { ...SIDE_PLANK, mirror: true },
  s3_6: { ...SIDE_PLANK, mirror: true },
  c2_2: CLIMBER,
  c3_2: CLIMBER,
  c1_5: HEEL_TOUCH,
}

export function getAnimation(exerciseId: string): Animation3D | undefined {
  return ANIMATIONS[exerciseId]
}

export function ExerciseDemonstration({ exercise }: { exercise: Exercise }) {
  const [failed, setFailed] = useState(false)
  const animation = ANIMATIONS[exercise.id]

  if (!animation || failed) return <YouTubeEmbed videoId={exercise.videoId} title={exercise.name} />

  return <ExerciseAnimation animation={animation} name={exercise.name} onError={() => setFailed(true)} />
}
