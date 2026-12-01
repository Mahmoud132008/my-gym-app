import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Eye,
  Pause,
  Play,
  Plus,
  SkipForward,
  Sun,
  Timer,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import type {
  ActiveWorkoutDraft,
  AppSettings,
  Exercise,
  LoggedSet,
  SetTag,
  SplitRoutine,
  UserProfile,
  WorkoutSession,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  calculateEpley1RM,
  calculateWorkingVolume,
  estimateWorkoutCalories,
  formatDateISO,
  getHistoricalExerciseBest,
  isPersonalRecord,
  kgToUnit,
  unitToKg,
} from '../utils/calculations';
import { triggerTimerCue } from '../storage/db';
import { useWakeLock } from '../hooks/usePWAInstall';
import { ExerciseVisual } from './svg/ExerciseVisual';
import { SmartSwapModal } from './SmartSwapModal';
import { ExercisePickerModal } from './ExercisePickerModal';

const SET_TAG_ORDER: SetTag[] = ['N', 'W', 'D', 'F'];

interface ActiveWorkoutViewProps {
  settings: AppSettings;
  profile: UserProfile;
  activeSplit: SplitRoutine;
  allExercises: Exercise[];
  sessions: WorkoutSession[];
  draft: ActiveWorkoutDraft | null;
  onUpdateDraft: (draft: ActiveWorkoutDraft | null) => void;
  onStartDayWorkout: (splitId: string, dayId: string) => void;
  onStartFreestyle: () => void;
  onCompleteSession: (session: WorkoutSession) => void;
  onToggleWakeLockSetting: () => void;
}

export const ActiveWorkoutView: React.FC<ActiveWorkoutViewProps> = ({
  settings,
  profile,
  activeSplit,
  allExercises,
  sessions,
  draft,
  onUpdateDraft,
  onStartDayWorkout,
  onStartFreestyle,
  onCompleteSession,
  onToggleWakeLockSetting,
}) => {
  const { language, unit } = settings;
  const t = TRANSLATIONS[language];

  const exercisesById = useMemo(
    () => new Map(allExercises.map((e) => [e.id, e])),
    [allExercises]
  );

  // Screen Wake Lock while an active workout is open and setting is enabled
  const wakeLockActive = useWakeLock(Boolean(draft) && settings.wakeLockEnabled);

  // Session elapsed timer
  const [elapsedSec, setElapsedSec] = useState(0);
  useEffect(() => {
    if (!draft) return;
    const update = () => setElapsedSec(Math.max(0, Math.floor((Date.now() - draft.startedAt) / 1000)));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [draft]);

  // Auto Rest Timer
  const [restRemaining, setRestRemaining] = useState(0);
  const [restTotal, setRestTotal] = useState(settings.defaultRestSeconds);
  const [restPaused, setRestPaused] = useState(false);

  useEffect(() => {
    if (restRemaining <= 0 || restPaused) return;
    const id = window.setInterval(() => {
      setRestRemaining((prev) => {
        if (prev <= 1) {
          triggerTimerCue(settings.soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [restRemaining, restPaused, settings.soundEnabled]);

  const startRestTimer = (seconds: number) => {
    const clamped = Math.max(30, Math.min(180, seconds));
    setRestTotal(clamped);
    setRestRemaining(clamped);
    setRestPaused(false);
  };

  // Modals & disclosures
  const [swapIndex, setSwapIndex] = useState<number | null>(null);
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [expandedFormIds, setExpandedFormIds] = useState<Record<string, boolean>>({});
  const [pendingSummary, setPendingSummary] = useState<WorkoutSession | null>(null);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Precompute historical bests per exercise in draft
  const historicalMap = useMemo(() => {
    const map = new Map<string, { best1RM: number; bestWeight: number; lastSets: LoggedSet[] }>();
    if (!draft) return map;
    for (const ex of draft.exercises) {
      if (!map.has(ex.exerciseId)) {
        map.set(ex.exerciseId, getHistoricalExerciseBest(ex.exerciseId, sessions));
      }
    }
    return map;
  }, [draft, sessions]);

  if (!draft) {
    return (
      <div className="animate-tab-in space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#141A22]">
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {t.workout.noActiveWorkout}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.workout.pickSplitToStart}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeSplit.days.map((day) => (
              <button
                key={day.id}
                type="button"
                onClick={() => onStartDayWorkout(activeSplit.id, day.id)}
                className="flex min-h-[76px] flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 text-start transition-colors hover:border-amber-500/60 hover:bg-amber-50/40 dark:border-slate-800 dark:bg-[#0F141B] dark:hover:border-amber-500/50"
              >
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {day.name[language]}
                </span>
                <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {day.exercises.length} {t.routines.exercisesCount}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={onStartFreestyle}
              className="flex min-h-[76px] flex-col justify-between rounded-xl border border-dashed border-amber-500/70 bg-amber-500/5 p-4 text-start hover:bg-amber-500/10"
            >
              <span className="text-sm font-bold text-amber-700 dark:text-amber-400">
                {t.dashboard.quickEmptyWorkout}
              </span>
              <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                + {t.workout.addExercise}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const updateSet = (exIdx: number, setIdx: number, patch: Partial<LoggedSet>) => {
    const nextExercises = draft.exercises.map((ex, i) => {
      if (i !== exIdx) return ex;
      const hist = historicalMap.get(ex.exerciseId);
      const nextSets = ex.sets.map((s, j) => {
        if (j !== setIdx) return s;
        const updated = { ...s, ...patch };
        updated.isPR = isPersonalRecord(updated, hist?.best1RM ?? 0);
        return updated;
      });
      return { ...ex, sets: nextSets };
    });

    onUpdateDraft({ ...draft, exercises: nextExercises });

    // Auto-start rest timer when a set is checked off
    if (patch.completed === true) {
      startRestTimer(settings.defaultRestSeconds);
    }
  };

  const addSet = (exIdx: number) => {
    const nextExercises = draft.exercises.map((ex, i) => {
      if (i !== exIdx) return ex;
      const prev = ex.sets[ex.sets.length - 1];
      const newSet: LoggedSet = {
        id: `set_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        weight: prev?.weight ?? 20,
        reps: prev?.reps ?? 10,
        tag: 'N',
        completed: false,
      };
      return { ...ex, sets: [...ex.sets, newSet] };
    });
    onUpdateDraft({ ...draft, exercises: nextExercises });
  };

  const removeSet = (exIdx: number, setIdx: number) => {
    const nextExercises = draft.exercises.map((ex, i) => {
      if (i !== exIdx) return ex;
      return { ...ex, sets: ex.sets.filter((_, j) => j !== setIdx) };
    });
    onUpdateDraft({ ...draft, exercises: nextExercises });
  };

  const removeExercise = (exIdx: number) => {
    onUpdateDraft({
      ...draft,
      exercises: draft.exercises.filter((_, i) => i !== exIdx),
    });
  };

  const handleSwapExercise = (replacement: Exercise) => {
    if (swapIndex === null) return;
    const nextExercises = draft.exercises.map((ex, i) => {
      if (i !== swapIndex) return ex;
      return {
        ...ex,
        exerciseId: replacement.id,
        sets: ex.sets.map((s) => ({ ...s, completed: false, isPR: false })),
      };
    });
    onUpdateDraft({ ...draft, exercises: nextExercises });
    setSwapIndex(null);
  };

  const handleAddExercise = (exercise: Exercise) => {
    const hist = getHistoricalExerciseBest(exercise.id, sessions);
    const defaultWeight = hist.lastSets[0]?.weight ?? (exercise.equipment === 'bodyweight' ? 0 : 20);
    const defaultReps = hist.lastSets[0]?.reps ?? 10;
    onUpdateDraft({
      ...draft,
      exercises: [
        ...draft.exercises,
        {
          exerciseId: exercise.id,
          sets: [
            { id: `s_${Date.now()}_1`, weight: defaultWeight, reps: defaultReps, tag: 'N', completed: false },
            { id: `s_${Date.now()}_2`, weight: defaultWeight, reps: defaultReps, tag: 'N', completed: false },
            { id: `s_${Date.now()}_3`, weight: defaultWeight, reps: defaultReps, tag: 'N', completed: false },
          ],
        },
      ],
    });
    setShowAddExercise(false);
  };

  const handlePrepareFinish = () => {
    const endedAt = Date.now();
    const durationMinutes = Math.max(1, Math.round((endedAt - draft.startedAt) / 60000));
    let totalVolumeKg = 0;
    let prCount = 0;

    for (const ex of draft.exercises) {
      totalVolumeKg += calculateWorkingVolume(ex.sets);
      prCount += ex.sets.filter((s) => s.completed && s.tag !== 'W' && s.isPR).length;
    }

    const estimatedCalories = estimateWorkoutCalories(
      durationMinutes,
      draft.intensity,
      profile.weightKg
    );

    const session: WorkoutSession = {
      id: `session_${endedAt}`,
      splitId: draft.splitId,
      dayId: draft.dayId,
      dayName: draft.dayName,
      date: formatDateISO(new Date(endedAt)),
      startedAt: draft.startedAt,
      endedAt,
      durationMinutes,
      intensity: draft.intensity,
      estimatedCalories,
      totalVolumeKg: Math.round(totalVolumeKg),
      prCount,
      exercises: draft.exercises,
    };
    setPendingSummary(session);
  };

  const currentSwapEx =
    swapIndex !== null ? exercisesById.get(draft.exercises[swapIndex]?.exerciseId) ?? null : null;

  return (
    <div className="animate-tab-in space-y-5 pb-24">
      {/* Workout Session Control Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#141A22]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-slate-900 dark:text-slate-100">
              {draft.dayName}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono-num font-semibold text-amber-700 dark:text-amber-400">
                {formatTimer(elapsedSec)}
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onToggleWakeLockSetting}
                className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                {settings.wakeLockEnabled
                  ? `${t.workout.wakeLockOn}${wakeLockActive ? '' : ''}`
                  : t.workout.wakeLockOff}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateDraft(null)}
              className="min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {t.workout.discardWorkout}
            </button>
            <button
              type="button"
              onClick={handlePrepareFinish}
              className="min-h-[44px] rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white hover:bg-emerald-700 whitespace-nowrap"
            >
              {t.workout.finishWorkout}
            </button>
          </div>
        </div>

        {/* Intensity selector for accurate calorie burn */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.workout.intensity}
          </span>
          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-[#0F141B]">
            {(['low', 'moderate', 'high'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onUpdateDraft({ ...draft, intensity: level })}
                className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                  draft.intensity === level
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-amber-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.workout[level]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exercise Cards */}
      <div className="space-y-4">
        {draft.exercises.map((loggedEx, exIdx) => {
          const ex = exercisesById.get(loggedEx.exerciseId);
          if (!ex) return null;
          const hist = historicalMap.get(ex.id);
          const formOpen = Boolean(expandedFormIds[ex.id]);

          // Compute best live 1RM for this exercise
          const bestCurrent1RM = loggedEx.sets.reduce((max, s) => {
            if (s.tag === 'W') return max;
            return Math.max(max, calculateEpley1RM(s.weight, s.reps));
          }, 0);

          return (
            <section
              key={`${ex.id}_${exIdx}`}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#141A22]"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {ex.name[language]}
                  </h2>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{t.muscles[ex.primaryMuscle]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.equipment[ex.equipment]}</span>
                    {bestCurrent1RM > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num text-amber-700 dark:text-amber-400">
                          {t.workout.est1RM}: {kgToUnit(bestCurrent1RM, unit)} {unit}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Action buttons: Form Guide, Smart Swap, Remove */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedFormIds((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {t.workout.formGuide}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwapIndex(exIdx)}
                    aria-label={`${t.workout.swapExercise} ${ex.name[language]}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-amber-500/15 px-3 text-xs font-semibold text-amber-700 hover:bg-amber-500/25 dark:text-amber-400 whitespace-nowrap"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    {t.workout.swapExercise}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeExercise(exIdx)}
                    aria-label={`${t.common.delete} ${ex.name[language]}`}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Expandable Form Visual + 2-Step Cues */}
              {formOpen && (
                <div className="mt-3 grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B] sm:grid-cols-2">
                  <ExerciseVisual exercise={ex} language={language} />
                  <div className="flex flex-col justify-center space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {t.library.formCues}
                    </div>
                    <p>1. {ex.cues[language][0]}</p>
                    <p>2. {ex.cues[language][1]}</p>
                  </div>
                </div>
              )}

              {/* Set Table Header */}
              <div className="mt-4 grid grid-cols-[40px_minmax(58px,1fr)_64px_56px_44px_24px] items-center gap-1 px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>{t.common.sets}</span>
                <span>{t.workout.previous}</span>
                <span className="text-center">{unit}</span>
                <span className="text-center">{t.common.reps}</span>
                <span className="text-center">✓</span>
                <span />
              </div>

              {/* Set Rows */}
              <div className="mt-1.5 space-y-2">
                {loggedEx.sets.map((set, setIdx) => {
                  const prevSet = hist?.lastSets[setIdx];
                  const nextTag = () => {
                    const idx = SET_TAG_ORDER.indexOf(set.tag);
                    const next = SET_TAG_ORDER[(idx + 1) % SET_TAG_ORDER.length];
                    updateSet(exIdx, setIdx, { tag: next });
                  };

                  const tagStyle =
                    set.tag === 'W'
                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                      : set.tag === 'D'
                      ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300'
                      : set.tag === 'F'
                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200';

                  return (
                    <div
                      key={set.id}
                      className={`grid grid-cols-[40px_minmax(58px,1fr)_64px_56px_44px_24px] items-center gap-1 rounded-xl p-1 ${
                        set.completed ? 'bg-emerald-500/10' : 'bg-transparent'
                      }`}
                    >
                      {/* Set Number & Tag Switcher */}
                      <button
                        type="button"
                        onClick={nextTag}
                        title={t.setTags[set.tag].label}
                        aria-label={`Set ${setIdx + 1} ${t.setTags[set.tag].label}`}
                        className={`flex min-h-[44px] flex-col items-center justify-center rounded-lg text-xs font-bold ${tagStyle}`}
                      >
                        <span className="font-mono-num leading-none">
                          {set.tag === 'N' ? setIdx + 1 : t.setTags[set.tag].short}
                        </span>
                      </button>

                      {/* Previous Session Performance + PR Indicator */}
                      <div className="min-w-0 px-1">
                        <div className="font-mono-num truncate text-xs text-slate-500 dark:text-slate-400">
                          {prevSet
                            ? `${kgToUnit(prevSet.weight, unit)}×${prevSet.reps}`
                            : '—'}
                        </div>
                        {set.completed && set.isPR && set.tag !== 'W' && (
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                            <Trophy className="h-3 w-3" />
                            {t.workout.prBadge}
                          </span>
                        )}
                      </div>

                      {/* Weight Input */}
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step={unit === 'kg' ? 2.5 : 5}
                        aria-label={`${ex.name[language]} Set ${setIdx + 1} ${t.common.weight}`}
                        value={kgToUnit(set.weight, unit)}
                        onChange={(e) => {
                          const v = parseFloat(e.target.value);
                          updateSet(exIdx, setIdx, {
                            weight: Number.isFinite(v) && v >= 0 ? unitToKg(v, unit) : 0,
                          });
                        }}
                        className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-2 text-center text-sm font-semibold text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                      />

                      {/* Reps Input */}
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        aria-label={`${ex.name[language]} Set ${setIdx + 1} ${t.common.reps}`}
                        value={set.reps}
                        onChange={(e) => {
                          const v = parseInt(e.target.value, 10);
                          updateSet(exIdx, setIdx, {
                            reps: Number.isFinite(v) && v >= 0 ? v : 0,
                          });
                        }}
                        className="font-mono-num min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-2 text-center text-sm font-semibold text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                      />

                      {/* Complete Set Checkmark Button */}
                      <button
                        type="button"
                        onClick={() => updateSet(exIdx, setIdx, { completed: !set.completed })}
                        aria-label={`Complete ${ex.name[language]} Set ${setIdx + 1}`}
                        aria-pressed={set.completed}
                        className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-transform active:scale-95 ${
                          set.completed
                            ? 'animate-check-pop bg-emerald-600 text-white'
                            : 'border border-slate-300 bg-slate-50 text-slate-400 hover:border-emerald-500 dark:border-slate-700 dark:bg-[#0F141B]'
                        }`}
                      >
                        <Check className="h-5 w-5 stroke-[2.5]" />
                      </button>

                      {/* Delete Set */}
                      <button
                        type="button"
                        onClick={() => removeSet(exIdx, setIdx)}
                        aria-label={`Delete set ${setIdx + 1}`}
                        className="flex min-h-[44px] items-center justify-center text-slate-400 hover:text-rose-500"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Add Set + Tag Legend */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => addSet(exIdx)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.workout.addSet}
                </button>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.setTags.W.short}={t.setTags.W.label} · {t.setTags.D.short}={t.setTags.D.label} ·{' '}
                  {t.setTags.F.short}={t.setTags.F.label}
                </span>
              </div>
            </section>
          );
        })}
      </div>

      {/* Add Exercise Button */}
      <button
        type="button"
        onClick={() => setShowAddExercise(true)}
        className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:border-amber-500 hover:text-amber-700 dark:border-slate-700 dark:bg-[#141A22] dark:text-slate-200 dark:hover:border-amber-500 dark:hover:text-amber-400"
      >
        <Plus className="h-4 w-4" />
        {t.workout.addExercise}
      </button>

      {/* Floating Auto Rest Timer Bar */}
      {restRemaining > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-40 w-[calc(100%-24px)] max-w-lg -translate-x-1/2 rounded-2xl border border-amber-500/40 bg-slate-900/95 p-3 text-white shadow-xl backdrop-blur-md md:bottom-6"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Timer className="h-5 w-5 text-amber-400" />
              <div>
                <div className="text-[11px] text-slate-400">{t.workout.restTimer}</div>
                <div className="font-mono-num text-xl font-bold text-amber-400">
                  {formatTimer(restRemaining)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRestRemaining((r) => Math.max(0, r - 15))}
                className="min-h-[44px] rounded-xl bg-slate-800 px-3 font-mono-num text-xs font-semibold hover:bg-slate-700"
              >
                -15s
              </button>
              <button
                type="button"
                onClick={() => {
                  setRestRemaining((r) => Math.min(300, r + 15));
                  setRestTotal((tot) => Math.max(tot, restRemaining + 15));
                }}
                className="min-h-[44px] rounded-xl bg-slate-800 px-3 font-mono-num text-xs font-semibold hover:bg-slate-700"
              >
                +15s
              </button>
              <button
                type="button"
                onClick={() => setRestPaused((p) => !p)}
                aria-label={restPaused ? t.workout.resume : t.workout.pause}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700"
              >
                {restPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setRestRemaining(0)}
                aria-label={t.workout.skipRest}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-amber-500 transition-[width] duration-300"
              style={{ width: `${Math.min(100, (restRemaining / Math.max(1, restTotal)) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Smart Swap Modal */}
      {currentSwapEx && (
        <SmartSwapModal
          currentExercise={currentSwapEx}
          allExercises={allExercises}
          language={language}
          onSelect={handleSwapExercise}
          onClose={() => setSwapIndex(null)}
        />
      )}

      {/* Add Exercise Picker */}
      {showAddExercise && (
        <ExercisePickerModal
          exercises={allExercises}
          language={language}
          onSelect={handleAddExercise}
          onClose={() => setShowAddExercise(false)}
        />
      )}

      {/* Workout Complete Summary Modal */}
      {pendingSummary && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="summary-heading"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
            <h2 id="summary-heading" className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {t.workout.sessionComplete}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {pendingSummary.dayName} · {pendingSummary.durationMinutes} {t.common.minutes}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B]">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.workout.totalVolume}</div>
                <div className="font-mono-num mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {kgToUnit(pendingSummary.totalVolumeKg, unit)} {unit}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B]">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.workout.estBurned}</div>
                <div className="font-mono-num mt-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {pendingSummary.estimatedCalories} {t.common.kcal}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B]">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.workout.completedSets}</div>
                <div className="font-mono-num mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {pendingSummary.exercises.reduce(
                    (sum, e) => sum + e.sets.filter((s) => s.completed && s.tag !== 'W').length,
                    0
                  )}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B]">
                <div className="text-xs text-slate-500 dark:text-slate-400">{t.workout.prsAchieved}</div>
                <div className="font-mono-num mt-1 text-lg font-bold text-amber-600 dark:text-amber-400">
                  {pendingSummary.prCount}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPendingSummary(null)}
                className="min-h-[46px] flex-1 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  onCompleteSession(pendingSummary);
                  setPendingSummary(null);
                  setRestRemaining(0);
                }}
                className="min-h-[46px] flex-1 rounded-xl bg-amber-600 text-sm font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950"
              >
                {t.workout.saveToHistory}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
