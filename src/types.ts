export type Language = 'en' | 'ar' | 'ja';
export type Theme = 'dark' | 'light';
export type WeightUnit = 'kg' | 'lbs';
export type SetTag = 'N' | 'W' | 'D' | 'F';

export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'abs'
  | 'forearms'
  | 'cardio';

export type EquipmentType =
  | 'barbell'
  | 'dumbbell'
  | 'machine'
  | 'cable'
  | 'bodyweight'
  | 'kettlebell';

export type MovementPattern =
  | 'push_horizontal'
  | 'push_incline'
  | 'push_vertical'
  | 'pull_vertical'
  | 'pull_horizontal'
  | 'hinge'
  | 'squat'
  | 'lunge'
  | 'leg_extension'
  | 'leg_curl'
  | 'hip_thrust'
  | 'fly_chest'
  | 'lateral_raise'
  | 'rear_delt'
  | 'curl'
  | 'tricep_extension'
  | 'calf'
  | 'core'
  | 'forearm'
  | 'cardio';

export interface LocalizedText {
  en: string;
  ar: string;
  ja: string;
}

export interface Exercise {
  id: string;
  name: LocalizedText;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: EquipmentType;
  pattern: MovementPattern;
  cues: {
    en: [string, string];
    ar: [string, string];
    ja: [string, string];
  };
  /** Folder slug inside yuhonas/free-exercise-db/main/exercises/ */
  imageSlug?: string;
  /** Optional compressed base64 photo for custom user exercises */
  customPhoto?: string;
  isCustom?: boolean;
}

export interface SplitExerciseConfig {
  exerciseId: string;
  targetSets: number;
  targetReps: string;
  restSeconds: number;
}

export interface SplitDay {
  id: string;
  name: LocalizedText;
  exercises: SplitExerciseConfig[];
}

export interface SplitRoutine {
  id: string;
  name: LocalizedText;
  isBuiltIn: boolean;
  days: SplitDay[];
  /** Weekday assignment: 0 = Sun .. 6 = Sat -> dayId or null for rest */
  weeklySchedule: Record<number, string | null>;
}

export interface LoggedSet {
  id: string;
  weight: number; // Always stored in kg internally
  reps: number;
  tag: SetTag;
  completed: boolean;
  isPR?: boolean;
}

export interface LoggedExercise {
  exerciseId: string;
  sets: LoggedSet[];
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  splitId: string;
  dayId: string;
  dayName: string;
  date: string; // YYYY-MM-DD
  startedAt: number; // epoch ms
  endedAt: number; // epoch ms
  durationMinutes: number;
  intensity: 'low' | 'moderate' | 'high';
  estimatedCalories: number;
  totalVolumeKg: number;
  prCount: number;
  exercises: LoggedExercise[];
}

export interface ActiveWorkoutDraft {
  splitId: string;
  dayId: string;
  dayName: string;
  startedAt: number;
  intensity: 'low' | 'moderate' | 'high';
  exercises: LoggedExercise[];
}

export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type DeficitTier = 'maintenance' | 'mild' | 'moderate' | 'aggressive';

export interface UserProfile {
  gender: Gender;
  age: number;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  selectedTier: DeficitTier;
  dailyWaterGoalMl: number;
}

export interface CalorieLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  calories: number;
  proteinGrams?: number;
  timestamp: number;
}

export interface BodyWeightEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
}

export interface WaterLogEntry {
  date: string; // YYYY-MM-DD
  amountMl: number;
}

export interface AppSettings {
  language: Language;
  theme: Theme;
  unit: WeightUnit;
  ultraLite: boolean;
  wakeLockEnabled: boolean;
  defaultRestSeconds: number;
  activeSplitId: string;
  soundEnabled: boolean;
}

export interface FullBackupPayload {
  version: number;
  exportedAt: string;
  settings: AppSettings;
  profile: UserProfile;
  customExercises: Exercise[];
  splits: SplitRoutine[];
  sessions: WorkoutSession[];
  calories: CalorieLogEntry[];
  weights: BodyWeightEntry[];
  waterLogs: WaterLogEntry[];
}

export type AppTab = 'dashboard' | 'workout' | 'routines' | 'library' | 'nutrition' | 'history' | 'tools';
