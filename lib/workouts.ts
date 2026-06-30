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

// IDs do TheActiveLife
const DEFAULT_WARMUP: ExerciseGroup[] = [
  [{ id: 'w_1', name: 'Mobilidade de Ombros', videoId: 'Na765G7QK5U', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
  [{ id: 'w_2', name: 'Rotação Torácica', videoId: 'EHZJns1bXPM', type: 'reps', sets: 1, repsOrTime: '10 Cada Lado' }],
];

const DEFAULT_COOLDOWN: ExerciseGroup[] = [
  [{ id: 'cd_1', name: 'Alongamento Peitoral', videoId: 'Cka38QWoVeY', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
  [{ id: 'cd_2', name: 'Posição da Criança', videoId: 'zauSHHqcfGM', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
];

export const workouts: WorkoutDay[] = [
  {
    dayIndex: 1,
    title: 'DIA 1: Superiores (Nível 1)',
    focus: 'Superiores',
    level: 1,
    warmup: DEFAULT_WARMUP,
    cooldown: DEFAULT_COOLDOWN,
    exercises: [
      [
        { id: 'a1_1', name: 'Flexão', videoId: 'edxiJ-s1GA0', type: 'reps', sets: 3, repsOrTime: '3 RPE' },
        { id: 'a1_2', name: 'Flexão Joelho', videoId: 'CMMIgELFtiI', type: 'reps', sets: 3, repsOrTime: '6 RPE' }
      ],
      [
        { id: 'a1_3', name: 'Prancha Alta', videoId: 'Vx5Cf1lP3g0', type: 'time', sets: 3, repsOrTime: '30 SEGS', durationSeconds: 30 },
        { id: 'a1_4', name: 'Prancha Baixa', videoId: 'Qt_pARyRKZI', type: 'time', sets: 3, repsOrTime: '30 SEGS', durationSeconds: 30 }
      ],
      [
        { id: 'a1_5', name: 'Prancha Lateral (E)', videoId: 'BSbTD2PWt5A', type: 'time', sets: 3, repsOrTime: '15 SEGS', durationSeconds: 15 },
        { id: 'a1_6', name: 'Prancha Lateral (D)', videoId: 'BSbTD2PWt5A', type: 'time', sets: 3, repsOrTime: '15 SEGS', durationSeconds: 15 }
      ]
    ],
  },
  {
    dayIndex: 2,
    title: 'DIA 2: Inferiores (Nível 1)',
    focus: 'Inferiores',
    level: 1,
    warmup: [
      [{ id: 'w_b1_1', name: 'Mobilidade de Quadril', videoId: 'm51AZSXMvEA', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
      [{ id: 'w_b1_2', name: 'Agachamento Livre (Leve)', videoId: 'FcQ77QxcotE', type: 'reps', sets: 1, repsOrTime: '15 Reps' }],
    ],
    cooldown: [
      [{ id: 'cd_b1_1', name: 'Alongamento Posterior de Coxa', videoId: 'jDFH__6aRGQ', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
      [{ id: 'cd_b1_2', name: 'Alongamento Quadríceps', videoId: 'Rt45IWGdSuk', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
    ],
    exercises: [
      [
        { id: 'b1_1', name: 'Agachamento Búlgaro (Cada perna)', videoId: 'qHDB5HkOrrs', type: 'reps', sets: 3, repsOrTime: '3 Reps' },
        { id: 'b1_2', name: 'Agachamento Normal', videoId: 'FcQ77QxcotE', type: 'reps', sets: 3, repsOrTime: '6 Reps' }
      ],
      [
        { id: 'b1_3', name: 'Isometria Agachamento (Cadeirinha)', videoId: 'mDdLC-yKudY', type: 'time', sets: 3, repsOrTime: '30 SEGS', durationSeconds: 30 },
        { id: 'b1_4', name: 'Panturrilha em Pé', videoId: 'RHJIiWflo_s', type: 'reps', sets: 3, repsOrTime: '15 Reps' }
      ]
    ],
  },
  {
    dayIndex: 3,
    title: 'DIA 3: Cardio (Nível 1)',
    focus: 'Cardio',
    level: 1,
    warmup: DEFAULT_WARMUP,
    cooldown: DEFAULT_COOLDOWN,
    exercises: [
      [
        { id: 'c1_1', name: 'Polichinelo', videoId: 'ov_GegSP7gY', type: 'time', sets: 3, repsOrTime: '30 SEGS', durationSeconds: 30 },
        { id: 'c1_2', name: 'Mountain Climbers', videoId: 'bTAnnkjzw88', type: 'time', sets: 3, repsOrTime: '30 SEGS', durationSeconds: 30 }
      ],
      [
        { id: 'c1_3', name: 'Burpee (sem flexão)', videoId: '68XOZKsvF5M', type: 'time', sets: 3, repsOrTime: '15 SEGS', durationSeconds: 15 },
        { id: 'c1_4', name: 'Corrida Estacionária (High Knees)', videoId: 'GjTALVhkSuw', type: 'time', sets: 3, repsOrTime: '15 SEGS', durationSeconds: 15 }
      ]
    ],
  },
  {
    dayIndex: 4,
    title: 'DIA 4: Superiores (Nível 2)',
    focus: 'Superiores',
    level: 2,
    warmup: DEFAULT_WARMUP,
    cooldown: DEFAULT_COOLDOWN,
    exercises: [
      [
        { id: 'a2_1', name: 'Flexão', videoId: 'edxiJ-s1GA0', type: 'reps', sets: 3, repsOrTime: '6 RPE' },
        { id: 'a2_2', name: 'Flexão Joelho', videoId: 'CMMIgELFtiI', type: 'reps', sets: 3, repsOrTime: '6-9 RPE' }
      ],
      [
        { id: 'a2_3', name: 'Prancha Alta', videoId: 'Vx5Cf1lP3g0', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 },
        { id: 'a2_4', name: 'Prancha Baixa', videoId: 'Qt_pARyRKZI', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 }
      ],
      [
        { id: 'a2_5', name: 'Prancha Lateral (E)', videoId: 'BSbTD2PWt5A', type: 'time', sets: 2, repsOrTime: '30 SEGS', durationSeconds: 30 },
        { id: 'a2_6', name: 'Prancha Lateral (D)', videoId: 'BSbTD2PWt5A', type: 'time', sets: 2, repsOrTime: '30 SEGS', durationSeconds: 30 }
      ]
    ],
  },
  {
    dayIndex: 5,
    title: 'DIA 5: Inferiores (Nível 2)',
    focus: 'Inferiores',
    level: 2,
    warmup: [
      [{ id: 'w_b2_1', name: 'Mobilidade de Quadril', videoId: 'm51AZSXMvEA', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
      [{ id: 'w_b2_2', name: 'Agachamento Livre (Leve)', videoId: 'FcQ77QxcotE', type: 'reps', sets: 1, repsOrTime: '15 Reps' }],
    ],
    cooldown: [
      [{ id: 'cd_b2_1', name: 'Alongamento Posterior de Coxa', videoId: 'jDFH__6aRGQ', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
      [{ id: 'cd_b2_2', name: 'Alongamento Quadríceps', videoId: 'Rt45IWGdSuk', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
    ],
    exercises: [
      [
        { id: 'b2_1', name: 'Agachamento Búlgaro (Cada perna)', videoId: 'qHDB5HkOrrs', type: 'reps', sets: 3, repsOrTime: '6 Reps' },
        { id: 'b2_2', name: 'Agachamento Normal', videoId: 'FcQ77QxcotE', type: 'reps', sets: 3, repsOrTime: '6-9 Reps' }
      ],
      [
        { id: 'b2_3', name: 'Isometria Agachamento (Cadeirinha)', videoId: 'mDdLC-yKudY', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 },
        { id: 'b2_4', name: 'Panturrilha em Pé', videoId: 'RHJIiWflo_s', type: 'reps', sets: 3, repsOrTime: '20 Reps' }
      ]
    ],
  },
  {
    dayIndex: 6,
    title: 'DIA 6: Cardio (Nível 2)',
    focus: 'Cardio',
    level: 2,
    warmup: DEFAULT_WARMUP,
    cooldown: DEFAULT_COOLDOWN,
    exercises: [
      [
        { id: 'c2_1', name: 'Polichinelo', videoId: 'ov_GegSP7gY', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 },
        { id: 'c2_2', name: 'Mountain Climbers', videoId: 'bTAnnkjzw88', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 }
      ],
      [
        { id: 'c2_3', name: 'Burpee (sem flexão)', videoId: '68XOZKsvF5M', type: 'time', sets: 2, repsOrTime: '30 SEGS', durationSeconds: 30 },
        { id: 'c2_4', name: 'Corrida Estacionária (High Knees)', videoId: 'GjTALVhkSuw', type: 'time', sets: 2, repsOrTime: '30 SEGS', durationSeconds: 30 }
      ]
    ],
  },
  {
    dayIndex: 7,
    title: 'DIA 7: Superiores (Nível 3)',
    focus: 'Superiores',
    level: 3,
    warmup: DEFAULT_WARMUP,
    cooldown: DEFAULT_COOLDOWN,
    exercises: [
      [
        { id: 'a3_1', name: 'Flexão', videoId: 'b_InAysKqSg', type: 'reps', sets: 3, repsOrTime: '9 RPE' },
        { id: 'a3_2', name: 'Flexão Joelho', videoId: 'CMMIgELFtiI', type: 'reps', sets: 3, repsOrTime: '9-12 RPE' }
      ],
      [
        { id: 'a3_3', name: 'Prancha Alta', videoId: 'Vx5Cf1lP3g0', type: 'time', sets: 2, repsOrTime: '60 SEGS', durationSeconds: 60 },
        { id: 'a3_4', name: 'Prancha Baixa', videoId: 'Qt_pARyRKZI', type: 'time', sets: 1, repsOrTime: '90 SEGS', durationSeconds: 90 }
      ],
      [
        { id: 'a3_5', name: 'Prancha Lateral (E)', videoId: 'BSbTD2PWt5A', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 },
        { id: 'a3_6', name: 'Prancha Lateral (D)', videoId: 'BSbTD2PWt5A', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 }
      ]
    ],
  },
  {
    dayIndex: 8,
    title: 'DIA 8: Inferiores (Nível 3)',
    focus: 'Inferiores',
    level: 3,
    warmup: [
      [{ id: 'w_b3_1', name: 'Mobilidade de Quadril', videoId: 'm51AZSXMvEA', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
      [{ id: 'w_b3_2', name: 'Agachamento Livre (Leve)', videoId: 'FcQ77QxcotE', type: 'reps', sets: 1, repsOrTime: '15 Reps' }],
    ],
    cooldown: [
      [{ id: 'cd_b3_1', name: 'Alongamento Posterior de Coxa', videoId: 'jDFH__6aRGQ', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
      [{ id: 'cd_b3_2', name: 'Alongamento Quadríceps', videoId: 'Rt45IWGdSuk', type: 'time', sets: 1, repsOrTime: '60 SEGS', durationSeconds: 60 }],
    ],
    exercises: [
      [
        { id: 'b3_1', name: 'Agachamento Búlgaro (Cada perna)', videoId: 'qHDB5HkOrrs', type: 'reps', sets: 3, repsOrTime: '9 Reps' },
        { id: 'b3_2', name: 'Agachamento Normal', videoId: 'FcQ77QxcotE', type: 'reps', sets: 3, repsOrTime: '9-12 Reps' }
      ],
      [
        { id: 'b3_3', name: 'Isometria Agachamento (Cadeirinha)', videoId: 'mDdLC-yKudY', type: 'time', sets: 2, repsOrTime: '60 SEGS', durationSeconds: 60 },
        { id: 'b3_4', name: 'Panturrilha em Pé', videoId: 'RHJIiWflo_s', type: 'reps', sets: 3, repsOrTime: '25 Reps' }
      ]
    ],
  },
  {
    dayIndex: 9,
    title: 'DIA 9: Cardio (Nível 3)',
    focus: 'Cardio',
    level: 3,
    warmup: DEFAULT_WARMUP,
    cooldown: DEFAULT_COOLDOWN,
    exercises: [
      [
        { id: 'c3_1', name: 'Polichinelo', videoId: 'ov_GegSP7gY', type: 'time', sets: 2, repsOrTime: '60 SEGS', durationSeconds: 60 },
        { id: 'c3_2', name: 'Mountain Climbers', videoId: 'bTAnnkjzw88', type: 'time', sets: 2, repsOrTime: '60 SEGS', durationSeconds: 60 }
      ],
      [
        { id: 'c3_3', name: 'Burpee (sem flexão)', videoId: '68XOZKsvF5M', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 },
        { id: 'c3_4', name: 'Corrida Estacionária (High Knees)', videoId: 'GjTALVhkSuw', type: 'time', sets: 2, repsOrTime: '45 SEGS', durationSeconds: 45 }
      ]
    ],
  },
];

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
