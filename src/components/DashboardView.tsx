import React, { useMemo } from 'react';
import {
  Calculator,
  ChevronRight,
  Droplets,
  Flame,
  Play,
  RotateCcw,
  Scale,
  Trophy,
} from 'lucide-react';
import type {
  ActiveWorkoutDraft,
  AppSettings,
  AppTab,
  CalorieLogEntry,
  Exercise,
  SplitRoutine,
  UserProfile,
  WaterLogEntry,
  WorkoutSession,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  calculateConsistencyStats,
  calculateEpley1RM,
  calculateMifflinStJeor,
  calculateMuscleRecovery,
  formatDateISO,
  kgToUnit,
} from '../utils/calculations';
import { MuscleHeatmapSvg } from './svg/MuscleHeatmapSvg';
import { ProgressRingSvg } from './svg/ProgressRingSvg';

interface DashboardViewProps {
  settings: AppSettings;
  profile: UserProfile;
  activeSplit: SplitRoutine;
  allExercises: Exercise[];
  sessions: WorkoutSession[];
  calories: CalorieLogEntry[];
  waterLogs: WaterLogEntry[];
  activeDraft: ActiveWorkoutDraft | null;
  onStartDayWorkout: (splitId: string, dayId: string) => void;
  onStartFreestyle: () => void;
  onResumeWorkout: () => void;
  onAddWater: (deltaMl: number) => void;
  onResetWater: () => void;
  onNavigate: (tab: AppTab) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  settings,
  profile,
  activeSplit,
  allExercises,
  sessions,
  calories,
  waterLogs,
  activeDraft,
  onStartDayWorkout,
  onStartFreestyle,
  onResumeWorkout,
  onAddWater,
  onResetWater,
  onNavigate,
}) => {
  const { language, unit } = settings;
  const t = TRANSLATIONS[language];
  const todayISO = formatDateISO(new Date());
  const todayDow = new Date().getDay();

  const exercisesById = useMemo(
    () => new Map(allExercises.map((e) => [e.id, e])),
    [allExercises]
  );

  const scheduledDayId = activeSplit.weeklySchedule[todayDow] ?? null;
  const scheduledDay = scheduledDayId
    ? activeSplit.days.find((d) => d.id === scheduledDayId) ?? null
    : null;

  const consistency = useMemo(
    () => calculateConsistencyStats(sessions, activeSplit.weeklySchedule),
    [sessions, activeSplit.weeklySchedule]
  );

  const recovery = useMemo(
    () => calculateMuscleRecovery(sessions, exercisesById),
    [sessions, exercisesById]
  );

  const caloriePlan = useMemo(
    () =>
      calculateMifflinStJeor({
        gender: profile.gender,
        age: profile.age,
        heightCm: profile.heightCm,
        weightKg: profile.weightKg,
        activityLevel: profile.activityLevel,
      }),
    [profile]
  );

  const targetCalories = caloriePlan.tiers[profile.selectedTier].calories;
  const todayConsumed = useMemo(
    () => calories.filter((c) => c.date === todayISO).reduce((s, c) => s + c.calories, 0),
    [calories, todayISO]
  );
  const todayBurned = useMemo(
    () => sessions.filter((s) => s.date === todayISO).reduce((s, x) => s + x.estimatedCalories, 0),
    [sessions, todayISO]
  );
  const remainingCalories = targetCalories - todayConsumed + todayBurned;
  const calProgress = targetCalories > 0 ? todayConsumed / (targetCalories + todayBurned) : 0;

  const todayWaterMl = useMemo(
    () => waterLogs.find((w) => w.date === todayISO)?.amountMl ?? 0,
    [waterLogs, todayISO]
  );
  const waterPct = Math.min(1, todayWaterMl / Math.max(500, profile.dailyWaterGoalMl));

  // Compute Top 3 Estimated 1RM lifts
  const topLifts = useMemo(() => {
    const bestMap = new Map<string, { est1RM: number; weight: number; reps: number }>();
    for (const s of sessions) {
      for (const ex of s.exercises) {
        for (const set of ex.sets) {
          if (!set.completed || set.tag === 'W') continue;
          const est = calculateEpley1RM(set.weight, set.reps);
          const prev = bestMap.get(ex.exerciseId);
          if (!prev || est > prev.est1RM) {
            bestMap.set(ex.exerciseId, { est1RM: est, weight: set.weight, reps: set.reps });
          }
        }
      }
    }
    return Array.from(bestMap.entries())
      .map(([id, data]) => ({ exercise: exercisesById.get(id), ...data }))
      .filter((item): item is { exercise: Exercise; est1RM: number; weight: number; reps: number } =>
        Boolean(item.exercise)
      )
      .sort((a, b) => b.est1RM - a.est1RM)
      .slice(0, 3);
  }, [sessions, exercisesById]);

  return (
    <div className="animate-tab-in space-y-6">
      {/* Row 1: Focal Hero Action + Consistency KPIs */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Focal Anchor Card: Today's Workout */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22] lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{t.dashboard.todaysPlan}</span>
              <span>
                {activeSplit.name[language]} · {t.weekdays[todayDow]}
              </span>
            </div>

            {activeDraft ? (
              <div className="mt-3">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {activeDraft.dayName}
                </h1>
                <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
                  {t.workout.activeSession} · {activeDraft.exercises.length} {t.routines.exercisesCount}
                </p>
              </div>
            ) : scheduledDay ? (
              <div className="mt-3">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {scheduledDay.name[language]}
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {scheduledDay.exercises
                    .slice(0, 3)
                    .map((cfg) => exercisesById.get(cfg.exerciseId)?.name[language])
                    .filter(Boolean)
                    .join(' · ')}
                  {scheduledDay.exercises.length > 3 ? ` +${scheduledDay.exercises.length - 3}` : ''}
                </p>
              </div>
            ) : (
              <div className="mt-3">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {t.common.restDay}
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {t.workout.pickSplitToStart}
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {activeDraft ? (
              <button
                type="button"
                onClick={onResumeWorkout}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white transition-transform active:scale-[0.98] hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 sm:flex-none whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" />
                {t.dashboard.resumeWorkout}
              </button>
            ) : scheduledDay ? (
              <button
                type="button"
                onClick={() => onStartDayWorkout(activeSplit.id, scheduledDay.id)}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white transition-transform active:scale-[0.98] hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 sm:flex-none whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" />
                {t.dashboard.startWorkout}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onStartDayWorkout(activeSplit.id, activeSplit.days[0].id)}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white transition-transform active:scale-[0.98] hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 sm:flex-none whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" />
                {activeSplit.days[0]?.name[language] ?? t.dashboard.startWorkout}
              </button>
            )}

            <button
              type="button"
              onClick={onStartFreestyle}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {t.dashboard.quickEmptyWorkout}
            </button>
          </div>
        </section>

        {/* Consistency + Hydration Side Summary */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#141A22]">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{t.dashboard.streak}</span>
              <Flame className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-3">
              <div className="font-mono-num text-3xl font-bold text-slate-900 dark:text-slate-100">
                {consistency.currentStreak}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.dashboard.days}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-amber-700 hover:underline dark:text-amber-400"
            >
              {t.nav.history}
              <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#141A22]">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.monthlyConsistency}
            </div>
            <div className="mt-3">
              <div className="font-mono-num text-3xl font-bold text-slate-900 dark:text-slate-100">
                {consistency.monthlyCompletionPct}%
              </div>
              <div className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                {consistency.monthlyCompleted} / {consistency.monthlyPlanned} {t.dashboard.sessionsThisMonth}
              </div>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
                style={{ width: `${consistency.monthlyCompletionPct}%` }}
              />
            </div>
          </div>

          {/* One-Tap Daily Water Counter spanning both columns */}
          <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#141A22]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-sky-500" />
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.dashboard.waterIntake}
                </span>
              </div>
              <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                {todayWaterMl} / {profile.dailyWaterGoalMl} {t.common.ml}
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-sky-500 transition-[width] duration-300"
                style={{ width: `${Math.round(waterPct * 100)}%` }}
              />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onAddWater(250)}
                className="min-h-[44px] flex-1 rounded-xl bg-sky-500/15 px-3 text-xs font-semibold text-sky-700 hover:bg-sky-500/25 dark:text-sky-300 whitespace-nowrap"
              >
                +250 {t.common.ml}
              </button>
              <button
                type="button"
                onClick={() => onAddWater(500)}
                className="min-h-[44px] flex-1 rounded-xl bg-sky-500/15 px-3 text-xs font-semibold text-sky-700 hover:bg-sky-500/25 dark:text-sky-300 whitespace-nowrap"
              >
                +500 {t.common.ml}
              </button>
              <button
                type="button"
                onClick={onResetWater}
                aria-label={t.common.reset}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Muscle Recovery Heatmap + Daily Calorie Ring + Best Lifts & Quick Utilities */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Muscle Recovery SVG Map */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22] lg:col-span-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t.dashboard.muscleRecovery}
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.tapMuscleHint}
            </span>
          </div>
          <MuscleHeatmapSvg recovery={recovery} language={language} />
        </section>

        {/* Right column: Calorie Ring + PRs + Shortcuts */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          {/* Daily Calories Balance */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t.dashboard.dailyNutrition}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('nutrition')}
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-amber-700 hover:underline dark:text-amber-400"
              >
                {t.nutrition.logMeal}
                <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <ProgressRingSvg
                progress={calProgress}
                centerLabel={String(Math.max(0, remainingCalories))}
                centerSublabel={t.dashboard.remaining}
                accentClass={remainingCalories < 0 ? 'stroke-rose-500' : 'stroke-amber-500'}
              />
              <div className="grid flex-1 grid-cols-3 gap-3 text-sm">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.nutrition.target}</div>
                  <div className="font-mono-num mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                    {targetCalories}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.consumed}</div>
                  <div className="font-mono-num mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                    {todayConsumed}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.burned}</div>
                  <div className="font-mono-num mt-0.5 font-bold text-emerald-600 dark:text-emerald-400">
                    +{todayBurned}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Best Lifts (Estimated 1RM) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t.dashboard.recentPRs}
              </h2>
              <Trophy className="h-4 w-4 text-amber-500" />
            </div>
            {topLifts.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.dashboard.noPRsYet}</p>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {topLifts.map((item) => (
                  <div
                    key={item.exercise.id}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.exercise.name[language]}
                      </div>
                      <div className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                        {kgToUnit(item.weight, unit)} {unit} × {item.reps}
                      </div>
                    </div>
                    <div className="shrink-0 text-end">
                      <div className="font-mono-num text-sm font-bold text-amber-700 dark:text-amber-400">
                        {kgToUnit(item.est1RM, unit)} {unit}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.workout.est1RM}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Quick Utility Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#141A22] dark:text-slate-100 dark:hover:bg-slate-800/60"
            >
              <Calculator className="h-4 w-4 text-amber-500" />
              <span className="truncate">{t.dashboard.openPlateCalc}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('nutrition')}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#141A22] dark:text-slate-100 dark:hover:bg-slate-800/60"
            >
              <Scale className="h-4 w-4 text-amber-500" />
              <span className="truncate">{t.dashboard.openCalories}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
