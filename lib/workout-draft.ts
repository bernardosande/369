import type { WorkoutLevel } from './workouts'

export type WorkoutDraft = {
  day: number
  level: WorkoutLevel
  step: number
  pending: boolean
  // Active time, counted step by step so a long pause does not inflate it
  elapsedMs?: number
  tickAt?: number
}

const MAX_STEP_MS = 10 * 60 * 1000

// Adds the time spent on the current step, capped so a workout left open does not count the pause.
export function tickWorkoutDraft(draft: WorkoutDraft, now = Date.now()): WorkoutDraft {
  const spent = draft.tickAt === undefined ? 0 : Math.min(Math.max(now - draft.tickAt, 0), MAX_STEP_MS)
  return { ...draft, elapsedMs: (draft.elapsedMs ?? 0) + spent, tickAt: now }
}

export function readWorkoutDraft(userId: string, activeDay: number): WorkoutDraft | null {
  try {
    const value = JSON.parse(localStorage.getItem(`369:workout:${userId}`) ?? 'null')
    if (!value || !Number.isInteger(value.day) || value.day < 1 ||
        ![1, 2, 3].includes(value.level) || !Number.isInteger(value.step) || value.step < 0 ||
        typeof value.pending !== 'boolean' ||
        (value.elapsedMs !== undefined && !(Number.isFinite(value.elapsedMs) && value.elapsedMs >= 0)) ||
        (value.tickAt !== undefined && !Number.isFinite(value.tickAt)) ||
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
