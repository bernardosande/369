import type { WorkoutLevel } from './workouts'

export type WorkoutDraft = {
  day: number
  level: WorkoutLevel
  step: number
  pending: boolean
}

export function readWorkoutDraft(userId: string, activeDay: number): WorkoutDraft | null {
  try {
    const value = JSON.parse(localStorage.getItem(`369:workout:${userId}`) ?? 'null')
    if (!value || !Number.isInteger(value.day) || value.day < 1 ||
        ![1, 2, 3].includes(value.level) || !Number.isInteger(value.step) || value.step < 0 ||
        typeof value.pending !== 'boolean' ||
        (value.day !== activeDay && !(value.pending && value.day < activeDay))) {
      return null
    }
    return value
  } catch {
    return null
  }
}

export function writeWorkoutDraft(userId: string, draft: WorkoutDraft | null) {
  try {
    const key = `369:workout:${userId}`
    if (draft) localStorage.setItem(key, JSON.stringify(draft))
    else localStorage.removeItem(key)
  } catch {
    // The workout still runs if the browser blocks local storage.
  }
}
