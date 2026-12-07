import type { Exercise } from './workouts'

// "30 SEGS" → { amount: 30, time: true }, "10 reps por lado" → { amount: 10, time: false, extra: 'por lado' }
export function parseVolume(repsOrTime: string) {
  const match = repsOrTime.trim().match(/^(\d+)\s*(segs?|reps?)\b\s*(.*)$/i)
  if (!match) return null
  return { amount: Number(match[1]), time: /^seg/i.test(match[2]), extra: match[3].toLowerCase() }
}

// Volume curto, para listas: "3 × 6", "3 × 30 s", "10 por lado"
export function listVolume(exercise: Exercise) {
  const volume = parseVolume(exercise.repsOrTime)
  if (!volume) return exercise.repsOrTime
  const short = volume.time ? `${volume.amount} s` : [volume.amount, volume.extra].filter(Boolean).join(' ')
  return exercise.sets > 1 ? `${exercise.sets} × ${short}` : short
}

// Volume de uma série, para a tela do exercício: "30 s", "6 repetições"
export function setVolume(exercise: Exercise) {
  const volume = parseVolume(exercise.repsOrTime)
  if (!volume) return exercise.repsOrTime
  if (volume.time) return `${volume.amount} s`
  return [volume.amount, volume.amount === 1 ? 'repetição' : 'repetições', volume.extra].filter(Boolean).join(' ')
}
