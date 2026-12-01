import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type {
  ActivityLevel,
  BodyWeightEntry,
  CalorieLogEntry,
  DeficitTier,
  Gender,
  Language,
  UserProfile,
  WeightUnit,
  WorkoutSession,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  calculate7DayMovingAverage,
  calculateMifflinStJeor,
  formatDateISO,
  kgToUnit,
  unitToKg,
} from '../utils/calculations';
import { ProgressRingSvg } from './svg/ProgressRingSvg';
import { WeightChartSvg } from './svg/WeightChartSvg';

interface NutritionAndWeightViewProps {
  language: Language;
  unit: WeightUnit;
  profile: UserProfile;
  calories: CalorieLogEntry[];
  weights: BodyWeightEntry[];
  sessions: WorkoutSession[];
  onUpdateProfile: (profile: UserProfile) => void;
  onAddCalorieEntry: (entry: CalorieLogEntry) => void;
  onDeleteCalorieEntry: (id: string) => void;
  onAddWeightEntry: (weightKg: number, date: string) => void;
  onDeleteWeightEntry: (id: string) => void;
}

const ACTIVITY_LEVELS: ActivityLevel[] = [
  'sedentary',
  'light',
  'moderate',
  'active',
  'very_active',
];

const TIER_KEYS: DeficitTier[] = ['maintenance', 'mild', 'moderate', 'aggressive'];

export const NutritionAndWeightView: React.FC<NutritionAndWeightViewProps> = ({
  language,
  unit,
  profile,
  calories,
  weights,
  sessions,
  onUpdateProfile,
  onAddCalorieEntry,
  onDeleteCalorieEntry,
  onAddWeightEntry,
  onDeleteWeightEntry,
}) => {
  const t = TRANSLATIONS[language];
  const todayISO = formatDateISO(new Date());

  // Meal form
  const [mealName, setMealName] = useState('');
  const [mealKcal, setMealKcal] = useState('');
  const [mealProtein, setMealProtein] = useState('');

  // Weight log form
  const [weightInput, setWeightInput] = useState(() => String(kgToUnit(profile.weightKg, unit)));
  const [weightDate, setWeightDate] = useState(todayISO);

  const plan = useMemo(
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

  const selectedPlan = plan.tiers[profile.selectedTier];

  const todaysMeals = useMemo(
    () => calories.filter((c) => c.date === todayISO).sort((a, b) => b.timestamp - a.timestamp),
    [calories, todayISO]
  );
  const todayConsumed = todaysMeals.reduce((sum, item) => sum + item.calories, 0);
  const todayProtein = todaysMeals.reduce((sum, item) => sum + (item.proteinGrams ?? 0), 0);
  const todayBurned = useMemo(
    () => sessions.filter((s) => s.date === todayISO).reduce((sum, s) => sum + s.estimatedCalories, 0),
    [sessions, todayISO]
  );

  const remaining = selectedPlan.calories - todayConsumed + todayBurned;
  const ringProgress =
    selectedPlan.calories > 0 ? todayConsumed / (selectedPlan.calories + todayBurned) : 0;

  const trendPoints = useMemo(() => calculate7DayMovingAverage(weights), [weights]);

  const handleLogMeal = (e: React.FormEvent) => {
    e.preventDefault();
    const kcal = parseInt(mealKcal, 10);
    const name = mealName.trim();
    if (!name || !Number.isFinite(kcal) || kcal <= 0) return;
    const protein = mealProtein.trim() ? parseInt(mealProtein, 10) : undefined;
    onAddCalorieEntry({
      id: `meal_${Date.now()}`,
      date: todayISO,
      name,
      calories: kcal,
      proteinGrams: protein && Number.isFinite(protein) && protein > 0 ? protein : undefined,
      timestamp: Date.now(),
    });
    setMealName('');
    setMealKcal('');
    setMealProtein('');
  };

  const handleLogWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(weightInput);
    if (!Number.isFinite(val) || val <= 20) return;
    const kg = unitToKg(val, unit);
    onAddWeightEntry(kg, weightDate);
    onUpdateProfile({ ...profile, weightKg: kg });
  };

  return (
    <div className="animate-tab-in space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t.nutrition.title}</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Mifflin-St Jeor Calculator + 3 Weight Loss Tiers */}
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22] lg:col-span-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {t.nutrition.calculatorTitle}
          </h2>

          {/* Profile Inputs */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.nutrition.gender}
              </label>
              <div className="mt-1 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-[#0F141B]">
                {(['male', 'female'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => onUpdateProfile({ ...profile, gender: g })}
                    className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                      profile.gender === g
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-amber-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {t.nutrition[g]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="calc-age" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.nutrition.age}
              </label>
              <input
                id="calc-age"
                type="number"
                min={14}
                max={99}
                value={profile.age}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, age: Math.max(14, parseInt(e.target.value, 10) || 20) })
                }
                className="font-mono-num mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold dark:border-slate-700 dark:bg-[#0F141B]"
              />
            </div>

            <div>
              <label htmlFor="calc-height" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.nutrition.heightCm}
              </label>
              <input
                id="calc-height"
                type="number"
                min={120}
                max={230}
                value={profile.heightCm}
                onChange={(e) =>
                  onUpdateProfile({
                    ...profile,
                    heightCm: Math.max(120, parseInt(e.target.value, 10) || 170),
                  })
                }
                className="font-mono-num mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold dark:border-slate-700 dark:bg-[#0F141B]"
              />
            </div>

            <div className="col-span-2 sm:col-span-2">
              <label htmlFor="calc-weight" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.nutrition.weightKg}
              </label>
              <input
                id="calc-weight"
                type="number"
                step="0.1"
                min={30}
                max={250}
                value={profile.weightKg}
                onChange={(e) =>
                  onUpdateProfile({
                    ...profile,
                    weightKg: Math.max(30, parseFloat(e.target.value) || 70),
                  })
                }
                className="font-mono-num mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold dark:border-slate-700 dark:bg-[#0F141B]"
              />
            </div>

            <div className="col-span-2 sm:col-span-2">
              <label htmlFor="calc-activity" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.nutrition.activityLevel}
              </label>
              <select
                id="calc-activity"
                value={profile.activityLevel}
                onChange={(e) =>
                  onUpdateProfile({ ...profile, activityLevel: e.target.value as ActivityLevel })
                }
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-semibold dark:border-slate-700 dark:bg-[#0F141B]"
              >
                {ACTIVITY_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {t.nutrition.activities[lvl]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* BMR & TDEE Summary */}
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 dark:bg-[#0F141B]">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.nutrition.bmr}</div>
              <div className="font-mono-num mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
                {plan.bmr} <span className="text-xs font-normal text-slate-500">{t.common.kcal}</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{t.nutrition.tdee}</div>
              <div className="font-mono-num mt-0.5 text-xl font-bold text-amber-700 dark:text-amber-400">
                {plan.tdee} <span className="text-xs font-normal text-slate-500">{t.common.kcal}</span>
              </div>
            </div>
          </div>

          {/* Selectable Weight Loss & Maintenance Tiers with Macros */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {TIER_KEYS.map((tierKey) => {
              const data = plan.tiers[tierKey];
              const isSelected = profile.selectedTier === tierKey;
              return (
                <button
                  key={tierKey}
                  type="button"
                  onClick={() => onUpdateProfile({ ...profile, selectedTier: tierKey })}
                  className={`rounded-xl border p-3.5 text-start transition-colors ${
                    isSelected
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0F141B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {t.nutrition.tiers[tierKey].title}
                    </span>
                    <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                      {t.nutrition.tiers[tierKey].subtitle}
                    </span>
                  </div>
                  <div className="font-mono-num mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                    {data.calories} {t.common.kcal}
                  </div>
                  <div className="font-mono-num mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                    P {data.proteinGrams}g · C {data.carbsGrams}g · F {data.fatGrams}g
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right Column: Daily Calorie Tracker + Meal Log */}
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22] lg:col-span-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {t.nutrition.dailyTrackerTitle}
          </h2>

          <div className="flex flex-wrap items-center gap-5">
            <ProgressRingSvg
              progress={ringProgress}
              size={124}
              centerLabel={String(Math.max(0, remaining))}
              centerSublabel={t.dashboard.remaining}
              accentClass={remaining < 0 ? 'stroke-rose-500' : 'stroke-amber-500'}
            />
            <div className="grid flex-1 grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.nutrition.target}</div>
                <div className="font-mono-num font-bold text-slate-900 dark:text-slate-100">
                  {selectedPlan.calories} {t.common.kcal}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.consumed}</div>
                <div className="font-mono-num font-bold text-slate-900 dark:text-slate-100">
                  {todayConsumed} {t.common.kcal}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.burned}</div>
                <div className="font-mono-num font-bold text-emerald-600 dark:text-emerald-400">
                  +{todayBurned} {t.common.kcal}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.nutrition.protein}</div>
                <div className="font-mono-num font-bold text-slate-900 dark:text-slate-100">
                  {todayProtein} / {selectedPlan.proteinGrams}g
                </div>
              </div>
            </div>
          </div>

          {/* Quick Add Meal Form */}
          <form onSubmit={handleLogMeal} className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
            <input
              type="text"
              required
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
              placeholder={t.nutrition.foodName}
              aria-label={t.nutrition.foodName}
              className="min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-[#0F141B] sm:col-span-4"
            />
            <input
              type="number"
              required
              min={1}
              value={mealKcal}
              onChange={(e) => setMealKcal(e.target.value)}
              placeholder={t.common.kcal}
              aria-label={t.nutrition.caloriesInput}
              className="font-mono-num min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-[#0F141B] sm:col-span-3"
            />
            <input
              type="number"
              min={0}
              value={mealProtein}
              onChange={(e) => setMealProtein(e.target.value)}
              placeholder={`${t.nutrition.protein} (g)`}
              aria-label={t.nutrition.proteinOptional}
              className="font-mono-num min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm dark:border-slate-700 dark:bg-[#0F141B] sm:col-span-3"
            />
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-amber-600 px-3 text-xs font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 sm:col-span-2 whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              {t.common.add}
            </button>
          </form>

          {/* Today's Food Log */}
          <div>
            <h3 className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.nutrition.todaysMeals}
            </h3>
            {todaysMeals.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.nutrition.noMealsToday}</p>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {todaysMeals.map((m) => (
                  <div key={m.id} className="flex items-center justify-between gap-2 py-2.5">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {m.name}
                      </div>
                      <div className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                        {m.calories} {t.common.kcal}
                        {m.proteinGrams ? ` · ${m.proteinGrams}g ${t.nutrition.protein}` : ''}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteCalorieEntry(m.id)}
                      aria-label={`${t.common.delete} ${m.name}`}
                      className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Body Weight Log & 7-Day Moving Average SVG Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {t.nutrition.bodyWeightTitle}
          </h2>
          <form onSubmit={handleLogWeight} className="flex flex-wrap items-center gap-2">
            <input
              type="date"
              value={weightDate}
              onChange={(e) => setWeightDate(e.target.value)}
              aria-label="Date"
              className="font-mono-num min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs dark:border-slate-700 dark:bg-[#0F141B]"
            />
            <input
              type="number"
              step="0.1"
              min={25}
              max={300}
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              aria-label={`${t.common.weight} (${unit})`}
              className="font-mono-num min-h-[44px] w-24 rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold dark:border-slate-700 dark:bg-[#0F141B]"
            />
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-amber-600 px-4 text-xs font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 whitespace-nowrap"
            >
              {t.nutrition.logWeight} ({unit})
            </button>
          </form>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <WeightChartSvg
              points={trendPoints}
              unit={unit}
              rawLabel={t.nutrition.rawWeight}
              avgLabel={t.nutrition.movingAvg7d}
              emptyLabel={t.common.noData}
            />
          </div>

          <div className="lg:col-span-4">
            <h3 className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.nutrition.recentEntries}
            </h3>
            <div className="max-h-52 divide-y divide-slate-200 overflow-y-auto dark:divide-slate-800">
              {[...weights]
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 10)
                .map((w) => (
                  <div key={w.id} className="flex items-center justify-between py-2 text-sm">
                    <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                      {w.date}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-num font-bold text-slate-900 dark:text-slate-100">
                        {kgToUnit(w.weightKg, unit)} {unit}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteWeightEntry(w.id)}
                        aria-label={`${t.common.delete} ${w.date}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
