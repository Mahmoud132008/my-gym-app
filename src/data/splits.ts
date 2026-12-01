import type {
  BodyWeightEntry,
  CalorieLogEntry,
  SplitRoutine,
  UserProfile,
  WaterLogEntry,
  WorkoutSession,
} from '../types';
import { formatDateISO } from '../utils/calculations';

export const DEFAULT_USER_PROFILE: UserProfile = {
  gender: 'male',
  age: 26,
  heightCm: 176,
  weightKg: 78.4,
  activityLevel: 'moderate',
  selectedTier: 'moderate',
  dailyWaterGoalMl: 3000,
};

export const BUILTIN_SPLITS: SplitRoutine[] = [
  {
    id: 'split_ppl',
    name: {
      en: 'Push / Pull / Legs (PPL)',
      ar: 'دفع / سحب / أرجل (PPL)',
      ja: 'プッシュ・プル・レッグ (PPL)',
    },
    isBuiltIn: true,
    days: [
      {
        id: 'ppl_push',
        name: { en: 'Push (Chest · Shoulders · Triceps)', ar: 'يوم الدفع (صدر · أكتاف · تراي)', ja: 'プッシュ（胸・肩・三頭）' },
        exercises: [
          { exerciseId: 'barbell_bench_press', targetSets: 4, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'incline_dumbbell_press', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'dumbbell_shoulder_press', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'dumbbell_lateral_raise', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'cable_tricep_pushdown', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
        ],
      },
      {
        id: 'ppl_pull',
        name: { en: 'Pull (Back · Rear Delts · Biceps)', ar: 'يوم السحب (ظهر · كتف خلفي · باي)', ja: 'プル（背中・リア・二頭）' },
        exercises: [
          { exerciseId: 'lat_pulldown', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'barbell_bent_over_row', targetSets: 3, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'seated_cable_row', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
          { exerciseId: 'cable_face_pull', targetSets: 3, targetReps: '15', restSeconds: 60 },
          { exerciseId: 'barbell_bicep_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
        ],
      },
      {
        id: 'ppl_legs',
        name: { en: 'Legs (Quads · Hamstrings · Calves)', ar: 'يوم الأرجل (فخذ · خلفيات · سمانة)', ja: 'レッグ（脚全体・カーフ）' },
        exercises: [
          { exerciseId: 'barbell_back_squat', targetSets: 4, targetReps: '6-8', restSeconds: 150 },
          { exerciseId: 'romanian_deadlift', targetSets: 3, targetReps: '8-10', restSeconds: 120 },
          { exerciseId: 'leg_press_machine', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
          { exerciseId: 'lying_leg_curl', targetSets: 3, targetReps: '10-12', restSeconds: 75 },
          { exerciseId: 'standing_calf_raise', targetSets: 4, targetReps: '12-15', restSeconds: 60 },
        ],
      },
    ],
    weeklySchedule: {
      0: null,
      1: 'ppl_push',
      2: 'ppl_pull',
      3: 'ppl_legs',
      4: null,
      5: 'ppl_push',
      6: 'ppl_pull',
    },
  },
  {
    id: 'split_upper_lower',
    name: {
      en: 'Upper / Lower (4-Day)',
      ar: 'علوي / سفلي (٤ أيام)',
      ja: '上半身・下半身分割（週4）',
    },
    isBuiltIn: true,
    days: [
      {
        id: 'ul_upper_a',
        name: { en: 'Upper Body A (Strength)', ar: 'الجزء العلوي A (قوة)', ja: '上半身A（高重量）' },
        exercises: [
          { exerciseId: 'barbell_bench_press', targetSets: 4, targetReps: '5-8', restSeconds: 120 },
          { exerciseId: 'barbell_bent_over_row', targetSets: 4, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'overhead_barbell_press', targetSets: 3, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'lat_pulldown', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'dumbbell_bicep_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
          { exerciseId: 'cable_tricep_pushdown', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
        ],
      },
      {
        id: 'ul_lower_a',
        name: { en: 'Lower Body A (Quad Focus)', ar: 'الجزء السفلي A (أماميات)', ja: '下半身A（四頭筋メイン）' },
        exercises: [
          { exerciseId: 'barbell_back_squat', targetSets: 4, targetReps: '6-8', restSeconds: 150 },
          { exerciseId: 'dumbbell_rdl', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'bulgarian_split_squat', targetSets: 3, targetReps: '10', restSeconds: 90 },
          { exerciseId: 'leg_extension_machine', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'standing_calf_raise', targetSets: 4, targetReps: '12-15', restSeconds: 60 },
        ],
      },
      {
        id: 'ul_upper_b',
        name: { en: 'Upper Body B (Hypertrophy)', ar: 'الجزء العلوي B (تضخيم)', ja: '上半身B（筋肥大）' },
        exercises: [
          { exerciseId: 'incline_dumbbell_press', targetSets: 3, targetReps: '8-12', restSeconds: 90 },
          { exerciseId: 'seated_cable_row', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
          { exerciseId: 'cable_chest_fly', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'dumbbell_lateral_raise', targetSets: 4, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'dumbbell_hammer_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
          { exerciseId: 'overhead_cable_tricep', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
        ],
      },
      {
        id: 'ul_lower_b',
        name: { en: 'Lower Body B (Posterior)', ar: 'الجزء السفلي B (خلفيات)', ja: '下半身B（ハム・臀筋）' },
        exercises: [
          { exerciseId: 'romanian_deadlift', targetSets: 4, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'leg_press_machine', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
          { exerciseId: 'barbell_hip_thrust', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'seated_leg_curl', targetSets: 3, targetReps: '10-12', restSeconds: 75 },
          { exerciseId: 'cable_crunch', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
        ],
      },
    ],
    weeklySchedule: {
      0: null,
      1: 'ul_upper_a',
      2: 'ul_lower_a',
      3: null,
      4: 'ul_upper_b',
      5: 'ul_lower_b',
      6: null,
    },
  },
  {
    id: 'split_full_body',
    name: {
      en: 'Full Body (3-Day)',
      ar: 'جسم كامل (٣ أيام)',
      ja: '全身法（週3回）',
    },
    isBuiltIn: true,
    days: [
      {
        id: 'fb_a',
        name: { en: 'Full Body A', ar: 'جسم كامل A', ja: '全身ワークアウト A' },
        exercises: [
          { exerciseId: 'barbell_back_squat', targetSets: 3, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'barbell_bench_press', targetSets: 3, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'lat_pulldown', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'dumbbell_lateral_raise', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'cable_crunch', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
        ],
      },
      {
        id: 'fb_b',
        name: { en: 'Full Body B', ar: 'جسم كامل B', ja: '全身ワークアウト B' },
        exercises: [
          { exerciseId: 'barbell_deadlift', targetSets: 3, targetReps: '5', restSeconds: 150 },
          { exerciseId: 'overhead_barbell_press', targetSets: 3, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'seated_cable_row', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
          { exerciseId: 'leg_press_machine', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
          { exerciseId: 'dumbbell_bicep_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
        ],
      },
      {
        id: 'fb_c',
        name: { en: 'Full Body C', ar: 'جسم كامل C', ja: '全身ワークアウト C' },
        exercises: [
          { exerciseId: 'goblet_squat', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
          { exerciseId: 'incline_dumbbell_press', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'one_arm_dumbbell_row', targetSets: 3, targetReps: '10', restSeconds: 90 },
          { exerciseId: 'lying_leg_curl', targetSets: 3, targetReps: '10-12', restSeconds: 75 },
          { exerciseId: 'cable_tricep_pushdown', targetSets: 3, targetReps: '12', restSeconds: 60 },
        ],
      },
    ],
    weeklySchedule: {
      0: null,
      1: 'fb_a',
      2: null,
      3: 'fb_b',
      4: null,
      5: 'fb_c',
      6: null,
    },
  },
  {
    id: 'split_bro',
    name: {
      en: 'Bro Split (5-Day)',
      ar: 'برو سبليت (عضلة يومياً)',
      ja: 'ブロスプリット（部位別5分割）',
    },
    isBuiltIn: true,
    days: [
      {
        id: 'bro_chest',
        name: { en: 'Chest Day', ar: 'يوم الصدر', ja: '胸の日' },
        exercises: [
          { exerciseId: 'barbell_bench_press', targetSets: 4, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'incline_dumbbell_press', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'pec_deck_fly', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'chest_dips', targetSets: 3, targetReps: '10-12', restSeconds: 90 },
        ],
      },
      {
        id: 'bro_back',
        name: { en: 'Back Day', ar: 'يوم الظهر', ja: '背中の日' },
        exercises: [
          { exerciseId: 'barbell_deadlift', targetSets: 3, targetReps: '5', restSeconds: 150 },
          { exerciseId: 'pull_ups', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'barbell_bent_over_row', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'straight_arm_pulldown', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
        ],
      },
      {
        id: 'bro_shoulders',
        name: { en: 'Shoulders Day', ar: 'يوم الأكتاف', ja: '肩の日' },
        exercises: [
          { exerciseId: 'overhead_barbell_press', targetSets: 4, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'dumbbell_lateral_raise', targetSets: 4, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'reverse_pec_deck', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'cable_face_pull', targetSets: 3, targetReps: '15', restSeconds: 60 },
        ],
      },
      {
        id: 'bro_arms',
        name: { en: 'Arms Day', ar: 'يوم الذراعين', ja: '腕の日' },
        exercises: [
          { exerciseId: 'barbell_bicep_curl', targetSets: 4, targetReps: '8-10', restSeconds: 75 },
          { exerciseId: 'skull_crushers', targetSets: 4, targetReps: '8-10', restSeconds: 75 },
          { exerciseId: 'dumbbell_hammer_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
          { exerciseId: 'cable_tricep_pushdown', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
        ],
      },
      {
        id: 'bro_legs',
        name: { en: 'Legs Day', ar: 'يوم الأرجل', ja: '脚の日' },
        exercises: [
          { exerciseId: 'barbell_back_squat', targetSets: 4, targetReps: '6-8', restSeconds: 150 },
          { exerciseId: 'romanian_deadlift', targetSets: 3, targetReps: '8-10', restSeconds: 120 },
          { exerciseId: 'leg_extension_machine', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'lying_leg_curl', targetSets: 3, targetReps: '12', restSeconds: 60 },
          { exerciseId: 'standing_calf_raise', targetSets: 4, targetReps: '15', restSeconds: 60 },
        ],
      },
    ],
    weeklySchedule: {
      0: null,
      1: 'bro_chest',
      2: 'bro_back',
      3: 'bro_shoulders',
      4: 'bro_arms',
      5: 'bro_legs',
      6: null,
    },
  },
  {
    id: 'split_arnold',
    name: {
      en: 'Arnold Split',
      ar: 'نظام أرنولد (Arnold Split)',
      ja: 'アーノルドスプリット',
    },
    isBuiltIn: true,
    days: [
      {
        id: 'arnold_chest_back',
        name: { en: 'Chest & Back', ar: 'الصدر والظهر', ja: '胸・背中' },
        exercises: [
          { exerciseId: 'barbell_bench_press', targetSets: 4, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'pull_ups', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'incline_dumbbell_press', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'barbell_bent_over_row', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'cable_chest_fly', targetSets: 3, targetReps: '12-15', restSeconds: 60 },
        ],
      },
      {
        id: 'arnold_shoulders_arms',
        name: { en: 'Shoulders & Arms', ar: 'الأكتاف والذراعين', ja: '肩・腕' },
        exercises: [
          { exerciseId: 'dumbbell_shoulder_press', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'cable_lateral_raise', targetSets: 4, targetReps: '12-15', restSeconds: 60 },
          { exerciseId: 'barbell_bicep_curl', targetSets: 4, targetReps: '8-10', restSeconds: 60 },
          { exerciseId: 'skull_crushers', targetSets: 4, targetReps: '8-10', restSeconds: 60 },
          { exerciseId: 'dumbbell_hammer_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
        ],
      },
      {
        id: 'arnold_legs',
        name: { en: 'Legs & Core', ar: 'الأرجل والبطن', ja: '脚・腹筋' },
        exercises: [
          { exerciseId: 'barbell_back_squat', targetSets: 4, targetReps: '6-8', restSeconds: 150 },
          { exerciseId: 'romanian_deadlift', targetSets: 3, targetReps: '8-10', restSeconds: 120 },
          { exerciseId: 'walking_lunges', targetSets: 3, targetReps: '12', restSeconds: 90 },
          { exerciseId: 'standing_calf_raise', targetSets: 4, targetReps: '15', restSeconds: 60 },
          { exerciseId: 'hanging_leg_raise', targetSets: 3, targetReps: '12', restSeconds: 60 },
        ],
      },
    ],
    weeklySchedule: {
      0: null,
      1: 'arnold_chest_back',
      2: 'arnold_shoulders_arms',
      3: 'arnold_legs',
      4: 'arnold_chest_back',
      5: 'arnold_shoulders_arms',
      6: 'arnold_legs',
    },
  },
];

/**
 * Generates realistic, deterministic initial seed data relative to the current clock
 * so recovery heatmap, previous session performance, PRs, calendar, and 7-day weight trend
 * are immediately rich and inspectable on first launch.
 */
export function createSeedData(nowMs: number = Date.now()): {
  sessions: WorkoutSession[];
  weights: BodyWeightEntry[];
  calories: CalorieLogEntry[];
  waterLogs: WaterLogEntry[];
} {
  const dayMs = 24 * 60 * 60 * 1000;
  const dt = (daysAgo: number, hourOffset = 10) => {
    const d = new Date(nowMs - daysAgo * dayMs);
    d.setHours(hourOffset, 0, 0, 0);
    return d;
  };

  // Session 1: Yesterday (16 hours ago) -> Push (Chest/Shoulders/Triceps show fatigued/recovering)
  const s1End = nowMs - 16 * 3600 * 1000;
  const s1Date = formatDateISO(new Date(s1End));

  // Session 2: 2 days ago (~36h ago) -> Pull (Back/Biceps show recovering)
  const s2End = nowMs - 36 * 3600 * 1000;
  const s2Date = formatDateISO(new Date(s2End));

  // Session 3: 4 days ago -> Legs (Recovered 48h+)
  const s3End = nowMs - 4 * dayMs;
  const s3Date = formatDateISO(new Date(s3End));

  // Session 4: 6 days ago -> Push (baseline for PR comparison)
  const s4End = nowMs - 6 * dayMs;
  const s4Date = formatDateISO(new Date(s4End));

  const sessions: WorkoutSession[] = [
    {
      id: 'seed_s1',
      splitId: 'split_ppl',
      dayId: 'ppl_push',
      dayName: 'Push (Chest · Shoulders · Triceps)',
      date: s1Date,
      startedAt: s1End - 54 * 60 * 1000,
      endedAt: s1End,
      durationMinutes: 54,
      intensity: 'high',
      estimatedCalories: 458,
      totalVolumeKg: 5420,
      prCount: 1,
      exercises: [
        {
          exerciseId: 'barbell_bench_press',
          sets: [
            { id: 's1_1', weight: 60, reps: 10, tag: 'W', completed: true },
            { id: 's1_2', weight: 82.5, reps: 8, tag: 'N', completed: true, isPR: true },
            { id: 's1_3', weight: 82.5, reps: 8, tag: 'N', completed: true },
            { id: 's1_4', weight: 80, reps: 7, tag: 'F', completed: true },
          ],
        },
        {
          exerciseId: 'incline_dumbbell_press',
          sets: [
            { id: 's1_5', weight: 28, reps: 10, tag: 'N', completed: true },
            { id: 's1_6', weight: 28, reps: 9, tag: 'N', completed: true },
            { id: 's1_7', weight: 26, reps: 10, tag: 'N', completed: true },
          ],
        },
        {
          exerciseId: 'dumbbell_lateral_raise',
          sets: [
            { id: 's1_8', weight: 12, reps: 14, tag: 'N', completed: true },
            { id: 's1_9', weight: 12, reps: 13, tag: 'N', completed: true },
          ],
        },
        {
          exerciseId: 'cable_tricep_pushdown',
          sets: [
            { id: 's1_10', weight: 32, reps: 12, tag: 'N', completed: true },
            { id: 's1_11', weight: 32, reps: 11, tag: 'D', completed: true },
          ],
        },
      ],
    },
    {
      id: 'seed_s2',
      splitId: 'split_ppl',
      dayId: 'ppl_pull',
      dayName: 'Pull (Back · Rear Delts · Biceps)',
      date: s2Date,
      startedAt: s2End - 50 * 60 * 1000,
      endedAt: s2End,
      durationMinutes: 50,
      intensity: 'moderate',
      estimatedCalories: 327,
      totalVolumeKg: 4860,
      prCount: 0,
      exercises: [
        {
          exerciseId: 'lat_pulldown',
          sets: [
            { id: 's2_1', weight: 65, reps: 10, tag: 'N', completed: true },
            { id: 's2_2', weight: 65, reps: 9, tag: 'N', completed: true },
            { id: 's2_3', weight: 60, reps: 10, tag: 'N', completed: true },
          ],
        },
        {
          exerciseId: 'barbell_bent_over_row',
          sets: [
            { id: 's2_4', weight: 75, reps: 8, tag: 'N', completed: true },
            { id: 's2_5', weight: 75, reps: 8, tag: 'N', completed: true },
          ],
        },
        {
          exerciseId: 'barbell_bicep_curl',
          sets: [
            { id: 's2_6', weight: 35, reps: 10, tag: 'N', completed: true },
            { id: 's2_7', weight: 35, reps: 10, tag: 'N', completed: true },
          ],
        },
      ],
    },
    {
      id: 'seed_s3',
      splitId: 'split_ppl',
      dayId: 'ppl_legs',
      dayName: 'Legs (Quads · Hamstrings · Calves)',
      date: s3Date,
      startedAt: s3End - 58 * 60 * 1000,
      endedAt: s3End,
      durationMinutes: 58,
      intensity: 'high',
      estimatedCalories: 492,
      totalVolumeKg: 7180,
      prCount: 1,
      exercises: [
        {
          exerciseId: 'barbell_back_squat',
          sets: [
            { id: 's3_1', weight: 100, reps: 6, tag: 'N', completed: true, isPR: true },
            { id: 's3_2', weight: 100, reps: 6, tag: 'N', completed: true },
            { id: 's3_3', weight: 95, reps: 7, tag: 'N', completed: true },
          ],
        },
        {
          exerciseId: 'romanian_deadlift',
          sets: [
            { id: 's3_4', weight: 90, reps: 8, tag: 'N', completed: true },
            { id: 's3_5', weight: 90, reps: 8, tag: 'N', completed: true },
          ],
        },
        {
          exerciseId: 'standing_calf_raise',
          sets: [
            { id: 's3_6', weight: 70, reps: 15, tag: 'N', completed: true },
            { id: 's3_7', weight: 70, reps: 14, tag: 'N', completed: true },
          ],
        },
      ],
    },
    {
      id: 'seed_s4',
      splitId: 'split_ppl',
      dayId: 'ppl_push',
      dayName: 'Push (Chest · Shoulders · Triceps)',
      date: s4Date,
      startedAt: s4End - 48 * 60 * 1000,
      endedAt: s4End,
      durationMinutes: 48,
      intensity: 'moderate',
      estimatedCalories: 314,
      totalVolumeKg: 4920,
      prCount: 0,
      exercises: [
        {
          exerciseId: 'barbell_bench_press',
          sets: [
            { id: 's4_1', weight: 80, reps: 8, tag: 'N', completed: true },
            { id: 's4_2', weight: 80, reps: 7, tag: 'N', completed: true },
          ],
        },
      ],
    },
  ];

  // 10-day weight trend
  const rawWeights = [79.8, 79.5, 79.6, 79.2, 79.1, 78.9, 79.0, 78.7, 78.5, 78.4];
  const weights: BodyWeightEntry[] = rawWeights.map((w, idx) => {
    const daysAgo = rawWeights.length - 1 - idx;
    const d = formatDateISO(dt(daysAgo));
    return {
      id: `seed_w_${idx}`,
      date: d,
      weightKg: w,
    };
  });

  const todayISO = formatDateISO(new Date(nowMs));
  const calories: CalorieLogEntry[] = [
    {
      id: 'seed_c1',
      date: todayISO,
      name: 'Oats, Whey & Banana',
      calories: 520,
      proteinGrams: 38,
      timestamp: nowMs - 4 * 3600 * 1000,
    },
    {
      id: 'seed_c2',
      date: todayISO,
      name: 'Grilled Chicken & Rice Bowl',
      calories: 640,
      proteinGrams: 52,
      timestamp: nowMs - 1 * 3600 * 1000,
    },
  ];

  const waterLogs: WaterLogEntry[] = [{ date: todayISO, amountMl: 1250 }];

  return { sessions, weights, calories, waterLogs };
}
