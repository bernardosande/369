export type ExerciseType = 'reps' | 'time';

export type Exercise = {
  id: string;
  name: string;
  videoId: string; // YouTube Video ID
  type: ExerciseType;
  sets: number;
  repsOrTime: string; // Texto para exibição rápida, ex: '3 RPE' ou '30 SEGS'
  durationSeconds?: number; // Necessário se type for 'time'
};

export type ExerciseGroup = Exercise[];

export type WorkoutDay = {
  dayIndex: number;
  title: string;
  focus: 'Superiores' | 'Inferiores' | 'Cardio';
  level: 1 | 2 | 3;
  warmup: ExerciseGroup[];
  exercises: ExerciseGroup[];
  cooldown: ExerciseGroup[];
};

export type PlaylistItem = 
  | { type: 'exercise'; exercise: Exercise; currentSet: number; phase: 'warmup' | 'workout' | 'cooldown' }
  | { type: 'rest'; duration: number; nextExerciseName?: string; phase: 'warmup' | 'workout' | 'cooldown' };

import workoutsData from '../data/workouts.json';

const DEFAULT_WARMUP: ExerciseGroup[] = workoutsData.defaultWarmup as ExerciseGroup[];
const DEFAULT_COOLDOWN: ExerciseGroup[] = workoutsData.defaultCooldown as ExerciseGroup[];

export const workouts: WorkoutDay[] = workoutsData.days.map((day: any) => ({
  ...day,
  warmup: day.warmup === 'default' ? DEFAULT_WARMUP : (day.warmup as ExerciseGroup[]),
  cooldown: day.cooldown === 'default' ? DEFAULT_COOLDOWN : (day.cooldown as ExerciseGroup[]),
})) as WorkoutDay[];

export function getWorkoutByDay(dayIndex: number): WorkoutDay {
  const normalizedIndex = ((dayIndex - 1) % 9 + 9) % 9;
  return workouts[normalizedIndex];
}

export function buildWorkoutPlaylist(day: WorkoutDay): PlaylistItem[] {
  const playlist: PlaylistItem[] = [];

  const addPhase = (groups: ExerciseGroup[], phase: 'warmup' | 'workout' | 'cooldown') => {
    groups.forEach((group, groupIndex) => {
      // Encontra o máximo de séries nesse grupo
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

            // Descanso
            const isLastExerciseInSet = (exIndex === group.length - 1);
            const isLastSetInGroup = (s === maxSets);
            const isLastGroupInPhase = (groupIndex === groups.length - 1);

            let restDuration = 0;
            let nextExerciseName = undefined;

            if (isLastSetInGroup && isLastExerciseInSet) {
              if (!isLastGroupInPhase) {
                restDuration = 30; // max: entre blocos
                const nextGroup = groups[groupIndex + 1];
                nextExerciseName = nextGroup[0].name;
              }
            } else {
              restDuration = 9; // min: entre exercícios do mesmo bloco ou entre séries
              // Descobre o próximo exercício (pode ser o próximo do grupo, ou volta pro primeiro se for trocar de série)
              if (!isLastExerciseInSet) {
                // próximo do grupo que ainda tem série
                for (let i = exIndex + 1; i < group.length; i++) {
                  if (s <= group[i].sets) {
                    nextExerciseName = group[i].name;
                    break;
                  }
                }
              } else {
                // volta pro primeiro do grupo na próxima série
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
