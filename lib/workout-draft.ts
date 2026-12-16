import type { WorkoutLevel } from './workouts'

export type WorkoutDraft = {
  day: number
  level: WorkoutLevel
  step: number
  pending: boolean
  // Active time, counted step by step so a long pause does not inflate it
  elapsedMs?: number
  tickAt?: number
  // When this copy was written, to pick the newest between the browser and the server
  savedAt?: number
}

const MAX_STEP_MS = 10 * 60 * 1000

// Adds the time spent on the current step, capped so a workout left open does not count the pause.
export function tickWorkoutDraft(draft: WorkoutDraft, now = Date.now()): WorkoutDraft {
  const spent = draft.tickAt === undefined ? 0 : Math.min(Math.max(now - draft.tickAt, 0), MAX_STEP_MS)
  return { ...draft, elapsedMs: (draft.elapsedMs ?? 0) + spent, tickAt: now }
}

// Accepts a saved draft only if it is well formed and belongs to the day the student is on.
export function parseWorkoutDraft(value: unknown, activeDay: number): WorkoutDraft | null {
  const draft = value as WorkoutDraft | null
  if (!draft || typeof draft !== 'object' || !Number.isInteger(draft.day) || draft.day < 1 ||
      ![1, 2, 3].includes(draft.level) || !Number.isInteger(draft.step) || draft.step < 0 ||
      typeof draft.pending !== 'boolean' ||
      (draft.elapsedMs !== undefined && !(Number.isFinite(draft.elapsedMs) && draft.elapsedMs >= 0)) ||
      (draft.tickAt !== undefined && !Number.isFinite(draft.tickAt)) ||
      (draft.savedAt !== undefined && !Number.isFinite(draft.savedAt)) ||
      (draft.day !== activeDay && !(draft.pending && draft.day < activeDay))) {
    return null
  }
  return draft
}

export function readWorkoutDraft(userId: string, activeDay: number): WorkoutDraft | null {
  try {
    return parseWorkoutDraft(JSON.parse(localStorage.getItem(`369:workout:${userId}`) ?? 'null'), activeDay)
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
