export type ExerciseType = 'reps' | 'time';

export type Exercise = {
  id: string;
  name: string;
  videoId: string;
  type: ExerciseType;
  sets: number;
  repsOrTime: string;
  durationSeconds?: number;
};

export type ExerciseGroup = Exercise[];

export type WorkoutFocus = 'Superiores' | 'Inferiores' | 'Cardio';
export type WorkoutLevel = 1 | 2 | 3;

export type LevelConfig = {
  label: string;
  restBetweenSets: number;
  restBetweenBlocks: number;
  description: string;
};

export type WorkoutTemplate = {
  title: string;
  focus: WorkoutFocus;
  level: WorkoutLevel;
  exercises: ExerciseGroup[];
};

export type WorkoutDay = {
  title: string;
  focus: WorkoutFocus;
  level: WorkoutLevel;
  warmup: ExerciseGroup[];
  exercises: ExerciseGroup[];
  cooldown: ExerciseGroup[];
};

export type PlaylistItem =
  | { type: 'exercise'; exercise: Exercise; currentSet: number; phase: 'warmup' | 'workout' | 'cooldown' }
  | { type: 'rest'; duration: number; nextExerciseName?: string; phase: 'warmup' | 'workout' | 'cooldown' };

import workoutsData from '../data/workouts.json';

// ── Level Config ──────────────────────────────────────────
export const levelConfigs: Record<string, LevelConfig> = workoutsData.levelConfig as Record<string, LevelConfig>;

export function getLevelConfig(level: WorkoutLevel): LevelConfig {
  return levelConfigs[String(level)];
}

// ── Focus Routing ─────────────────────────────────────────
const FOCUS_CYCLE: WorkoutFocus[] = ['Superiores', 'Inferiores', 'Cardio'];

export function getFocusForDay(dayIndex: number): WorkoutFocus {
  const normalized = ((dayIndex - 1) % 3 + 3) % 3;
  return FOCUS_CYCLE[normalized];
}

// ── Warmup & Cooldown ─────────────────────────────────────
const WARMUP_MAP: Record<string, ExerciseGroup[]> = {
  Superiores: workoutsData.warmups.upper as ExerciseGroup[],
  Inferiores: workoutsData.warmups.lower as ExerciseGroup[],
  Cardio: workoutsData.warmups.cardio as ExerciseGroup[],
};

const COOLDOWN_MAP: Record<string, ExerciseGroup[]> = {
  Superiores: workoutsData.cooldowns.upper as ExerciseGroup[],
  Inferiores: workoutsData.cooldowns.lower as ExerciseGroup[],
  Cardio: workoutsData.cooldowns.cardio as ExerciseGroup[],
};

// ── Workout Retrieval ─────────────────────────────────────
const WORKOUTS = workoutsData.workouts as Record<string, Record<string, WorkoutTemplate>>;

export function getWorkoutByFocusAndLevel(focus: WorkoutFocus, level: WorkoutLevel): WorkoutDay {
  const template = WORKOUTS[focus][String(level)];
  return {
    title: template.title,
    focus: template.focus as WorkoutFocus,
    level: template.level as WorkoutLevel,
    warmup: WARMUP_MAP[focus],
    exercises: template.exercises as ExerciseGroup[],
    cooldown: COOLDOWN_MAP[focus],
  };
}

export function getWorkoutByDay(dayIndex: number, level: WorkoutLevel = 2): WorkoutDay {
  const focus = getFocusForDay(dayIndex);
  return getWorkoutByFocusAndLevel(focus, level);
}

export function getEstimatedWorkoutMinutes(playlist: PlaylistItem[]): number {
  const totalSeconds = playlist.reduce((seconds, item) => {
    if (item.type === 'rest') return seconds + item.duration;
    return seconds + (item.exercise.durationSeconds ?? 45);
  }, 0);
  return Math.ceil(totalSeconds / 60);
}

// ── Playlist Builder ──────────────────────────────────────
export function buildWorkoutPlaylist(day: WorkoutDay, level?: WorkoutLevel): PlaylistItem[] {
  const playlist: PlaylistItem[] = [];
  const config = getLevelConfig(level ?? day.level);
  const restSets = config.restBetweenSets;
  const restBlocks = config.restBetweenBlocks;

  const addPhase = (groups: ExerciseGroup[], phase: 'warmup' | 'workout' | 'cooldown') => {
    const sets = groups.flatMap((group, groupIndex) => {
      const entries: { exercise: Exercise; currentSet: number; groupIndex: number }[] = [];
      const maxSets = Math.max(...group.map(exercise => exercise.sets));
      for (let currentSet = 1; currentSet <= maxSets; currentSet++) {
        for (const exercise of group) {
          if (currentSet <= exercise.sets) entries.push({ exercise, currentSet, groupIndex });
        }
      }
      return entries;
    });

    sets.forEach(({ exercise, currentSet, groupIndex }, index) => {
      playlist.push({ type: 'exercise', exercise, currentSet, phase });
      const next = sets[index + 1];
      if (next) {
        playlist.push({
          type: 'rest',
          duration: next.groupIndex === groupIndex && next.currentSet === currentSet ? restSets : restBlocks,
          nextExerciseName: next.exercise.name,
          phase
        });
      }
    });
  };

  // 1. Warmup
  if (day.warmup.length > 0) {
    addPhase(day.warmup, 'warmup');
    if (day.exercises.length > 0) {
      playlist.push({
        type: 'rest',
        duration: 15,
        nextExerciseName: day.exercises[0][0].name,
        phase: 'warmup'
      });
    }
  }

  // 2. Workout: one circuit through every exercise per round
  if (day.exercises.length > 0) {
    addPhase([day.exercises.flat()], 'workout');
    if (day.cooldown.length > 0) {
      playlist.push({
        type: 'rest',
        duration: 15,
        nextExerciseName: day.cooldown[0][0].name,
        phase: 'workout'
      });
    }
  }

  // 3. Cooldown
  if (day.cooldown.length > 0) {
    addPhase(day.cooldown, 'cooldown');
  }

  return playlist;
}
