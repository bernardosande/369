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
  targetMinutes: number;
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

// ── Playlist Builder ──────────────────────────────────────
export function buildWorkoutPlaylist(day: WorkoutDay, level?: WorkoutLevel): PlaylistItem[] {
  const playlist: PlaylistItem[] = [];
  const config = getLevelConfig(level ?? day.level);
  const restSets = config.restBetweenSets;
  const restBlocks = config.restBetweenBlocks;

  const addPhase = (groups: ExerciseGroup[], phase: 'warmup' | 'workout' | 'cooldown') => {
    groups.forEach((group, groupIndex) => {
      const maxSets = Math.max(...group.map(ex => ex.sets));

      for (let s = 1; s <= maxSets; s++) {
        group.forEach((ex, exIndex) => {
          if (s <= ex.sets) {
            playlist.push({
              type: 'exercise',
              exercise: ex,
              currentSet: s,
              phase
            });

            const isLastExerciseInSet = (exIndex === group.length - 1);
            const isLastSetInGroup = (s === maxSets);
            const isLastGroupInPhase = (groupIndex === groups.length - 1);

            let restDuration = 0;
            let nextExerciseName = undefined;

            if (isLastSetInGroup && isLastExerciseInSet) {
              if (!isLastGroupInPhase) {
                restDuration = restBlocks;
                const nextGroup = groups[groupIndex + 1];
                nextExerciseName = nextGroup[0].name;
              }
            } else {
              restDuration = restSets;
              if (!isLastExerciseInSet) {
                for (let i = exIndex + 1; i < group.length; i++) {
                  if (s <= group[i].sets) {
                    nextExerciseName = group[i].name;
                    break;
                  }
                }
              } else {
                for (let i = 0; i < group.length; i++) {
                  if (s + 1 <= group[i].sets) {
                    nextExerciseName = group[i].name;
                    break;
                  }
                }
              }
            }

            if (restDuration > 0) {
              playlist.push({
                type: 'rest',
                duration: restDuration,
                nextExerciseName,
                phase
              });
            }
          }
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

  // 2. Workout
  if (day.exercises.length > 0) {
    addPhase(day.exercises, 'workout');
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
