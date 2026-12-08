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
const PUSHUP: Animation3D = { sheet: 'pushup', hold: false, pace: 3 }
const KNEE_PUSHUP: Animation3D = { sheet: 'kneepush', hold: false, pace: 3 }
const SQUAT: Animation3D = { sheet: 'squat', hold: false, pace: 3 }
const BULGARIAN: Animation3D = { sheet: 'bulgarian', hold: false, pace: 3 }
const BRIDGE: Animation3D = { sheet: 'bridge', hold: false, pace: 3 }
const WALL_SIT: Animation3D = { sheet: 'wallsit', hold: true, pace: 20 }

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
  s1_1: { sheet: 'wallpush', hold: false, pace: 3 },
  s1_2: { sheet: 'inclinepush', hold: false, pace: 3 },
  s1_4: { sheet: 'wallplank', hold: true, pace: 15 },
  s1_5: { sheet: 'scapula', hold: false, pace: 3 },
  s1_6: { sheet: 'lateralraise', hold: false, pace: 3 },
  s2_1: PUSHUP,
  s3_1: PUSHUP,
  s2_2: KNEE_PUSHUP,
  s3_2: KNEE_PUSHUP,
  i1_1: { sheet: 'boxsquat', hold: false, pace: 3 },
  i2_2: SQUAT,
  i3_2: SQUAT,
  w_l2: SQUAT,
  i2_1: BULGARIAN,
  i3_1: BULGARIAN,
  i1_2: BRIDGE,
  i2_5: BRIDGE,
  i3_5: BRIDGE,
  i1_3: { sheet: 'hipabduct', hold: false, pace: 4 },
  i1_5: WALL_SIT,
  i2_3: WALL_SIT,
  i3_3: WALL_SIT,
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
