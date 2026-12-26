'use client'

import { useState } from 'react'
import { useCharacter, type Character } from '@/lib/character'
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
const CALF_RAISE: Animation3D = { sheet: 'calfraise', hold: false, pace: 2.5 }
const JUMPING_JACK: Animation3D = { sheet: 'jumpingjack', hold: false, pace: 1.5 }
const HIGH_KNEES: Animation3D = { sheet: 'highknees', hold: false, pace: 1.2 }
const MARCH: Animation3D = { sheet: 'march', hold: false, pace: 1.8 }
const BURPEE: Animation3D = { sheet: 'burpee', hold: false, pace: 2.5 }
const SHADOW_BOX: Animation3D = { sheet: 'shadowbox', hold: false, pace: 2.2 }
const SHOULDER_ROLL: Animation3D = { sheet: 'shoulderroll', hold: false, pace: 2.5 }
const THORACIC: Animation3D = { sheet: 'thoracic', hold: false, pace: 3 }
const PEC_STRETCH: Animation3D = { sheet: 'pecstretch', hold: true, pace: 8 }
const CHILD_POSE: Animation3D = { sheet: 'childpose', hold: true, pace: 8 }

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
  i1_4: CALF_RAISE,
  i2_4: CALF_RAISE,
  i3_4: CALF_RAISE,
  c1_1: MARCH,
  c1_2: { sheet: 'stepjack', hold: false, pace: 2 },
  c1_3: SHADOW_BOX,
  c1_4: { sheet: 'kneeraise', hold: false, pace: 2 },
  c2_1: JUMPING_JACK,
  c2_3: BURPEE,
  c2_4: HIGH_KNEES,
  c2_5: SHADOW_BOX,
  c3_1: JUMPING_JACK,
  c3_3: BURPEE,
  c3_4: HIGH_KNEES,
  c3_5: SHADOW_BOX,
  w_u1: SHOULDER_ROLL,
  w_u2: THORACIC,
  w_u3: { sheet: 'armcircle', hold: false, pace: 3 },
  w_l1: { sheet: 'hipcircle', hold: false, pace: 3 },
  w_l3: { sheet: 'legswing', hold: false, pace: 2.2 },
  w_c1: SHOULDER_ROLL,
  w_c2: THORACIC,
  w_c3: MARCH,
  cd_u1: PEC_STRETCH,
  cd_u2: CHILD_POSE,
  cd_l1: { sheet: 'hamstring', hold: true, pace: 8 },
  cd_l2: { sheet: 'quadstretch', hold: true, pace: 8 },
  cd_c1: PEC_STRETCH,
  cd_c2: CHILD_POSE,
}

// As mesmas animações com outro personagem, nas folhas de public/3d/<personagem>
const withCharacter = (character: Character): Record<string, Animation3D> => Object.fromEntries(
  Object.entries(ANIMATIONS).map(([id, animation]) => [id, { ...animation, sheet: `${character}/${animation.sheet}` }])
)

const CHARACTER_ANIMATIONS: Record<Character, Record<string, Animation3D>> = {
  boneco: ANIMATIONS,
  bubba: withCharacter('bubba'),
  ybot: withCharacter('ybot'),
  xbot: withCharacter('xbot'),
}

export function getAnimation(exerciseId: string, character: Character): Animation3D | undefined {
  return CHARACTER_ANIMATIONS[character][exerciseId]
}

export function ExerciseDemonstration({
  exercise,
  duringWorkout = false,
}: {
  exercise: Exercise
  duringWorkout?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const animation = getAnimation(exercise.id, useCharacter())

  if (!animation || failed) return <YouTubeEmbed videoId={exercise.videoId} title={exercise.name} />

  return <ExerciseAnimation animation={animation} name={exercise.name} duringWorkout={duringWorkout} onError={() => setFailed(true)} />
}
