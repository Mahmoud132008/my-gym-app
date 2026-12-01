import type {
  ActivityLevel,
  BodyWeightEntry,
  Exercise,
  Gender,
  LoggedSet,
  MuscleGroup,
  WeightUnit,
  WorkoutSession,
} from '../types';

export const KG_TO_LBS = 2.2046226218;

export function kgToUnit(kg: number, unit: WeightUnit): number {
  if (!Number.isFinite(kg)) return 0;
  if (unit === 'kg') return Math.round(kg * 10) / 10;
  return Math.round(kg * KG_TO_LBS * 10) / 10;
}

export function unitToKg(val: number, unit: WeightUnit): number {
  if (!Number.isFinite(val)) return 0;
  if (unit === 'kg') return Math.round(val * 100) / 100;
  return Math.round((val / KG_TO_LBS) * 100) / 100;
}

/**
 * Epley 1RM Formula: weight * (1 + reps / 30)
 */
export function calculateEpley1RM(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0 || !Number.isFinite(weight) || !Number.isFinite(reps)) {
    return 0;
  }
  if (reps === 1) return Math.round(weight * 10) / 10;
  return Math.round(weight * (1 + reps / 30) * 10) / 10;
}

/**
 * Compute working volume (Warm-up sets 'W' and uncompleted sets are excluded).
 */
export function calculateWorkingVolume(sets: LoggedSet[]): number {
  return sets.reduce((sum, s) => {
    if (!s.completed || s.tag === 'W' || s.weight <= 0 || s.reps <= 0) return sum;
    return sum + s.weight * s.reps;
  }, 0);
}

/**
 * Find historical best 1RM and best weight for an exercise (ignoring 'W' warmup sets).
 */
export function getHistoricalExerciseBest(
  exerciseId: string,
  sessions: WorkoutSession[]
): { best1RM: number; bestWeight: number; lastSets: LoggedSet[] } {
  let best1RM = 0;
  let bestWeight = 0;
  let lastSets: LoggedSet[] = [];
  let latestTimestamp = -1;

  for (const session of sessions) {
    const match = session.exercises.find((e) => e.exerciseId === exerciseId);
    if (!match) continue;
    const completedWorking = match.sets.filter((s) => s.completed && s.tag !== 'W');
    if (session.endedAt > latestTimestamp && match.sets.some((s) => s.completed)) {
      latestTimestamp = session.endedAt;
      lastSets = match.sets.filter((s) => s.completed);
    }
    for (const s of completedWorking) {
      const est = calculateEpley1RM(s.weight, s.reps);
      if (est > best1RM) best1RM = est;
      if (s.weight > bestWeight) bestWeight = s.weight;
    }
  }

  return { best1RM, bestWeight, lastSets };
}

/**
 * Returns true if the given working set beats the historical best estimated 1RM.
 * Warmup sets ('W') never count as PRs.
 */
export function isPersonalRecord(
  set: Pick<LoggedSet, 'weight' | 'reps' | 'tag' | 'completed'>,
  historicalBest1RM: number
): boolean {
  if (!set.completed || set.tag === 'W' || set.weight <= 0 || set.reps <= 0) {
    return false;
  }
  const current1RM = calculateEpley1RM(set.weight, set.reps);
  return historicalBest1RM > 0 ? current1RM > historicalBest1RM : current1RM > 0;
}

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export interface MacroTargets {
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}

export interface CaloriePlanResult {
  bmr: number;
  tdee: number;
  tiers: {
    maintenance: MacroTargets;
    mild: MacroTargets;
    moderate: MacroTargets;
    aggressive: MacroTargets;
  };
}

function computeMacros(calories: number, weightKg: number): MacroTargets {
  // High-protein gym-preserving macro split: ~1.8-2.0g/kg protein, ~25% calories from fat, rest carbs
  const safeCal = Math.max(1200, Math.round(calories));
  const proteinGrams = Math.min(Math.round(weightKg * 2.0), Math.round((safeCal * 0.4) / 4));
  const fatGrams = Math.max(35, Math.round((safeCal * 0.25) / 9));
  const remainingCals = Math.max(0, safeCal - proteinGrams * 4 - fatGrams * 9);
  const carbsGrams = Math.round(remainingCals / 4);
  return {
    calories: safeCal,
    proteinGrams,
    carbsGrams,
    fatGrams,
  };
}

/**
 * Mifflin-St Jeor Equation for BMR, TDEE, and 3 weight-loss deficit tiers (-250, -500, -750 kcal).
 */
export function calculateMifflinStJeor(params: {
  gender: Gender;
  age: number;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
}): CaloriePlanResult {
  const { gender, age, heightCm, weightKg, activityLevel } = params;
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = Math.round(gender === 'male' ? base + 5 : base - 161);
  const tdee = Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
  const floor = gender === 'male' ? 1500 : 1200;

  return {
    bmr,
    tdee,
    tiers: {
      maintenance: computeMacros(tdee, weightKg),
      mild: computeMacros(Math.max(floor, tdee - 250), weightKg),
      moderate: computeMacros(Math.max(floor, tdee - 500), weightKg),
      aggressive: computeMacros(Math.max(floor, tdee - 750), weightKg),
    },
  };
}

/**
 * Estimate calories burned during a resistance training session using MET formula:
 * kcal = MET * weightKg * (durationMinutes / 60)
 */
export function estimateWorkoutCalories(
  durationMinutes: number,
  intensity: 'low' | 'moderate' | 'high',
  weightKg: number
): number {
  if (durationMinutes <= 0 || weightKg <= 0) return 0;
  const met = intensity === 'low' ? 3.5 : intensity === 'moderate' ? 5.0 : 6.5;
  return Math.round(met * weightKg * (durationMinutes / 60));
}

export interface WeightTrendPoint {
  date: string;
  weightKg: number;
  movingAvg7d: number;
}

/**
 * Sort entries chronologically and compute a 7-day rolling window average for each point.
 */
export function calculate7DayMovingAverage(entries: BodyWeightEntry[]): WeightTrendPoint[] {
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  return sorted.map((entry, idx) => {
    const currentMs = new Date(entry.date + 'T00:00:00Z').getTime();
    const sevenDaysMs = 6 * 24 * 60 * 60 * 1000;
    const windowEntries = sorted.filter((other, j) => {
      if (j > idx) return false;
      const otherMs = new Date(other.date + 'T00:00:00Z').getTime();
      return currentMs - otherMs <= sevenDaysMs;
    });
    const avg =
      windowEntries.reduce((sum, item) => sum + item.weightKg, 0) / Math.max(1, windowEntries.length);
    return {
      date: entry.date,
      weightKg: entry.weightKg,
      movingAvg7d: Math.round(avg * 100) / 100,
    };
  });
}

export interface PlateBreakdown {
  weight: number;
  countPerSide: number;
}

export interface BarbellCalculationResult {
  barWeight: number;
  targetWeight: number;
  achievableWeight: number;
  weightPerSide: number;
  platesPerSide: PlateBreakdown[];
  remainder: number;
}

const STANDARD_KG_PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
const STANDARD_LBS_PLATES = [45, 35, 25, 10, 5, 2.5];

/**
 * Compute exact Olympic plates needed per side for a target barbell weight.
 */
export function calculateBarbellPlates(
  targetWeight: number,
  barWeight: number,
  unit: WeightUnit
): BarbellCalculationResult {
  const available = unit === 'kg' ? STANDARD_KG_PLATES : STANDARD_LBS_PLATES;
  if (targetWeight <= barWeight || targetWeight <= 0) {
    return {
      barWeight,
      targetWeight,
      achievableWeight: barWeight,
      weightPerSide: 0,
      platesPerSide: [],
      remainder: 0,
    };
  }

  let remainingPerSide = (targetWeight - barWeight) / 2;
  const platesPerSide: PlateBreakdown[] = [];
  let loadedPerSide = 0;

  for (const plate of available) {
    const count = Math.floor((remainingPerSide + 1e-6) / plate);
    if (count > 0) {
      platesPerSide.push({ weight: plate, countPerSide: count });
      loadedPerSide += plate * count;
      remainingPerSide -= plate * count;
    }
  }

  const achievableWeight = Math.round((barWeight + loadedPerSide * 2) * 100) / 100;
  const remainder = Math.round((targetWeight - achievableWeight) * 100) / 100;

  return {
    barWeight,
    targetWeight,
    achievableWeight,
    weightPerSide: Math.round(loadedPerSide * 100) / 100,
    platesPerSide,
    remainder: remainder < 0.01 ? 0 : remainder,
  };
}

export type RecoveryStatus = 'fatigued' | 'recovering' | 'recovered';

export interface MuscleRecoveryInfo {
  muscle: MuscleGroup;
  status: RecoveryStatus;
  hoursSinceTrained: number | null;
  lastTrainedAt: number | null;
}

const ALL_MUSCLES: MuscleGroup[] = [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'quads',
  'hamstrings',
  'glutes',
  'calves',
  'abs',
  'forearms',
  'cardio',
];

/**
 * Compute recovery status per muscle group:
 * 0-24h -> fatigued (red), 24-48h -> recovering (amber), 48h+ or untrained -> recovered (green).
 */
export function calculateMuscleRecovery(
  sessions: WorkoutSession[],
  exercisesById: Map<string, Exercise>,
  nowMs: number = Date.now()
): Record<MuscleGroup, MuscleRecoveryInfo> {
  const latestByMuscle: Partial<Record<MuscleGroup, number>> = {};

  for (const session of sessions) {
    for (const loggedEx of session.exercises) {
      const hasCompletedWorking = loggedEx.sets.some((s) => s.completed && s.tag !== 'W');
      if (!hasCompletedWorking) continue;
      const ex = exercisesById.get(loggedEx.exerciseId);
      if (!ex) continue;

      const ts = session.endedAt;
      if (!latestByMuscle[ex.primaryMuscle] || ts > latestByMuscle[ex.primaryMuscle]!) {
        latestByMuscle[ex.primaryMuscle] = ts;
      }
      // Secondary muscles count as half fatigue impact (equivalent to +24h recovery headstart)
      for (const sec of ex.secondaryMuscles) {
        const adjustedTs = ts - 24 * 60 * 60 * 1000;
        if (!latestByMuscle[sec] || adjustedTs > latestByMuscle[sec]!) {
          latestByMuscle[sec] = adjustedTs;
        }
      }
    }
  }

  const result = {} as Record<MuscleGroup, MuscleRecoveryInfo>;
  for (const muscle of ALL_MUSCLES) {
    const lastTs = latestByMuscle[muscle] ?? null;
    if (lastTs === null) {
      result[muscle] = {
        muscle,
        status: 'recovered',
        hoursSinceTrained: null,
        lastTrainedAt: null,
      };
    } else {
      const hours = Math.max(0, (nowMs - lastTs) / (1000 * 60 * 60));
      let status: RecoveryStatus = 'recovered';
      if (hours < 24) status = 'fatigued';
      else if (hours < 48) status = 'recovering';
      result[muscle] = {
        muscle,
        status,
        hoursSinceTrained: Math.round(hours),
        lastTrainedAt: lastTs,
      };
    }
  }
  return result;
}

export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Compute workout consistency streak (counts consecutive days up to today allowing planned rest days,
 * or consecutive training weeks / active days). Specifically counts consecutive training sessions
 * meeting planned schedule without missing a scheduled training day, plus total sessions this month.
 */
export function calculateConsistencyStats(
  sessions: WorkoutSession[],
  weeklySchedule: Record<number, string | null>,
  todayDate: Date = new Date()
): {
  currentStreak: number;
  monthlyCompleted: number;
  monthlyPlanned: number;
  monthlyCompletionPct: number;
} {
  const completedDates = new Set(sessions.map((s) => s.date));

  // Monthly planned vs completed (up to today in current month)
  const year = todayDate.getFullYear();
  const month = todayDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayDay = todayDate.getDate();

  let monthlyPlanned = 0;
  let monthlyCompleted = 0;

  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(year, month, d);
    const iso = formatDateISO(dt);
    const dow = dt.getDay();
    const isPlanned = Boolean(weeklySchedule[dow]);
    if (d <= todayDay && isPlanned) {
      monthlyPlanned++;
    }
    if (completedDates.has(iso)) {
      monthlyCompleted++;
    }
  }

  const monthlyCompletionPct =
    monthlyPlanned > 0
      ? Math.min(100, Math.round((monthlyCompleted / monthlyPlanned) * 100))
      : monthlyCompleted > 0
      ? 100
      : 0;

  // Streak: walk backwards from today up to 90 days; count completed workout days,
  // skip rest days without breaking streak, break only if a past planned day was missed.
  let currentStreak = 0;
  for (let offset = 0; offset < 90; offset++) {
    const dt = new Date(todayDate);
    dt.setDate(todayDate.getDate() - offset);
    const iso = formatDateISO(dt);
    const dow = dt.getDay();
    const isPlanned = Boolean(weeklySchedule[dow]);

    if (completedDates.has(iso)) {
      currentStreak++;
    } else if (offset === 0) {
      // Today isn't over yet; don't break streak if today's workout hasn't happened yet
      continue;
    } else if (isPlanned) {
      break;
    }
  }

  return {
    currentStreak,
    monthlyCompleted,
    monthlyPlanned: Math.max(monthlyPlanned, monthlyCompleted),
    monthlyCompletionPct,
  };
}
