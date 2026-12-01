import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Check,
  Edit3,
  Play,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type {
  Exercise,
  Language,
  SplitDay,
  SplitRoutine,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { SmartSwapModal } from './SmartSwapModal';
import { ExercisePickerModal } from './ExercisePickerModal';

interface RoutinesViewProps {
  language: Language;
  splits: SplitRoutine[];
  activeSplitId: string;
  allExercises: Exercise[];
  onSetActiveSplit: (splitId: string) => void;
  onSaveSplit: (split: SplitRoutine) => void;
  onDeleteSplit: (splitId: string) => void;
  onStartDayWorkout: (splitId: string, dayId: string) => void;
}

export const RoutinesView: React.FC<RoutinesViewProps> = ({
  language,
  splits,
  activeSplitId,
  allExercises,
  onSetActiveSplit,
  onSaveSplit,
  onDeleteSplit,
  onStartDayWorkout,
}) => {
  const t = TRANSLATIONS[language];
  const exercisesById = useMemo(
    () => new Map(allExercises.map((e) => [e.id, e])),
    [allExercises]
  );

  const [selectedSplitId, setSelectedSplitId] = useState(activeSplitId);
  const selectedSplit = splits.find((s) => s.id === selectedSplitId) ?? splits[0];

  const [editingSplit, setEditingSplit] = useState<SplitRoutine | null>(null);
  const [pickerDayIdx, setPickerDayIdx] = useState<number | null>(null);
  const [swapTarget, setSwapTarget] = useState<{ dayIdx: number; exIdx: number; exercise: Exercise } | null>(null);

  // Custom Routine Builder modal state
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderName, setBuilderName] = useState('');
  const [builderDaysCount, setBuilderDaysCount] = useState(4);
  const [builderDayNames, setBuilderDayNames] = useState<string[]>([
    'Day 1',
    'Day 2',
    'Day 3',
    'Day 4',
    'Day 5',
    'Day 6',
    'Day 7',
  ]);
  const [builderError, setBuilderError] = useState('');

  const startEditing = (split: SplitRoutine) => {
    setEditingSplit(JSON.parse(JSON.stringify(split)) as SplitRoutine);
  };

  const handleSaveEdit = () => {
    if (!editingSplit) return;
    onSaveSplit(editingSplit);
    setSelectedSplitId(editingSplit.id);
    setEditingSplit(null);
  };

  const handleCreateCustomRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = builderName.trim();
    if (!cleanName) {
      setBuilderError(t.routines.splitName);
      return;
    }
    const id = `custom_split_${Date.now()}`;
    const days: SplitDay[] = Array.from({ length: builderDaysCount }, (_, idx) => {
      const label = builderDayNames[idx]?.trim() || `Day ${idx + 1}`;
      return {
        id: `${id}_d${idx + 1}`,
        name: { en: label, ar: label, ja: label },
        exercises: [],
      };
    });
    const weeklySchedule: Record<number, string | null> = {
      0: null,
      1: null,
      2: null,
      3: null,
      4: null,
      5: null,
      6: null,
    };
    // Distribute days cleanly across Mon..Sun
    const dayOrder = [1, 2, 3, 4, 5, 6, 0];
    days.forEach((d, idx) => {
      weeklySchedule[dayOrder[idx]] = d.id;
    });

    const newSplit: SplitRoutine = {
      id,
      name: { en: cleanName, ar: cleanName, ja: cleanName },
      isBuiltIn: false,
      days,
      weeklySchedule,
    };

    onSaveSplit(newSplit);
    setSelectedSplitId(newSplit.id);
    setBuilderOpen(false);
    setBuilderName('');
    setBuilderError('');
    // Immediately open editor so user can populate exercises
    startEditing(newSplit);
  };

  const updateEditingDay = (dayIdx: number, updater: (day: SplitDay) => SplitDay) => {
    if (!editingSplit) return;
    setEditingSplit({
      ...editingSplit,
      days: editingSplit.days.map((d, i) => (i === dayIdx ? updater(d) : d)),
    });
  };

  const moveExercise = (dayIdx: number, exIdx: number, dir: -1 | 1) => {
    updateEditingDay(dayIdx, (day) => {
      const target = exIdx + dir;
      if (target < 0 || target >= day.exercises.length) return day;
      const copy = [...day.exercises];
      const [item] = copy.splice(exIdx, 1);
      copy.splice(target, 0, item);
      return { ...day, exercises: copy };
    });
  };

  const handleQuickSwapInView = (dayIdx: number, exIdx: number, replacement: Exercise) => {
    const updated: SplitRoutine = JSON.parse(JSON.stringify(selectedSplit));
    updated.days[dayIdx].exercises[exIdx].exerciseId = replacement.id;
    onSaveSplit(updated);
    if (editingSplit && editingSplit.id === updated.id) {
      setEditingSplit(updated);
    }
    setSwapTarget(null);
  };

  return (
    <div className="animate-tab-in space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {t.routines.title}
          </h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {t.routines.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setBuilderOpen(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-600 px-4 text-sm font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          {t.routines.createCustom}
        </button>
      </div>

      {/* Split Selector Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {splits.map((sp) => {
          const isSelected = sp.id === selectedSplit.id;
          const isActive = sp.id === activeSplitId;
          return (
            <button
              key={sp.id}
              type="button"
              onClick={() => {
                setSelectedSplitId(sp.id);
                setEditingSplit(null);
              }}
              className={`min-h-[46px] shrink-0 rounded-xl border px-4 py-2 text-start transition-colors whitespace-nowrap ${
                isSelected
                  ? 'border-amber-500 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#141A22] dark:text-slate-300'
              }`}
            >
              <div className="text-sm font-semibold">{sp.name[language]}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {sp.days.length} {t.dashboard.days}
                {isActive ? ` · ${t.common.active}` : ''}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Split Detail or Inline Editor */}
      {editingSplit ? (
        <section className="space-y-5 rounded-2xl border border-amber-500/50 bg-white p-5 dark:bg-[#141A22]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="min-w-0 flex-1">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.routines.splitName}
              </label>
              <input
                type="text"
                value={editingSplit.name[language]}
                onChange={(e) =>
                  setEditingSplit({
                    ...editingSplit,
                    name: { ...editingSplit.name, [language]: e.target.value },
                  })
                }
                className="mt-1 min-h-[44px] w-full max-w-md rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingSplit(null)}
                className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-amber-600 px-4 text-xs font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950"
              >
                <Check className="h-4 w-4" />
                {t.routines.saveRoutine}
              </button>
            </div>
          </div>

          {/* Weekly Schedule Mapper */}
          <div>
            <h3 className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {t.routines.weeklySchedule}
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
              {t.weekdays.map((wd, dow) => (
                <div key={dow} className="rounded-xl bg-slate-50 p-2 dark:bg-[#0F141B]">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {wd}
                  </label>
                  <select
                    value={editingSplit.weeklySchedule[dow] ?? ''}
                    onChange={(e) =>
                      setEditingSplit({
                        ...editingSplit,
                        weeklySchedule: {
                          ...editingSplit.weeklySchedule,
                          [dow]: e.target.value || null,
                        },
                      })
                    }
                    className="mt-1 min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141A22] dark:text-slate-100"
                  >
                    <option value="">{t.common.restDay}</option>
                    {editingSplit.days.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name[language]}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* Days Editor */}
          <div className="space-y-4">
            {editingSplit.days.map((day, dayIdx) => (
              <div
                key={day.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0F141B]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    aria-label={`${t.routines.dayName} ${dayIdx + 1}`}
                    value={day.name[language]}
                    onChange={(e) =>
                      updateEditingDay(dayIdx, (d) => ({
                        ...d,
                        name: { ...d.name, [language]: e.target.value },
                      }))
                    }
                    className="min-h-[42px] flex-1 rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-[#141A22] dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => setPickerDayIdx(dayIdx)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-amber-500/15 px-3 text-xs font-semibold text-amber-700 hover:bg-amber-500/25 dark:text-amber-400 whitespace-nowrap"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {t.routines.addExerciseToDay}
                  </button>
                </div>

                <div className="mt-3 space-y-2">
                  {day.exercises.map((cfg, exIdx) => {
                    const ex = exercisesById.get(cfg.exerciseId);
                    if (!ex) return null;
                    return (
                      <div
                        key={`${cfg.exerciseId}_${exIdx}`}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#141A22]"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {ex.name[language]}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {t.muscles[ex.primaryMuscle]} · {t.equipment[ex.equipment]}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <input
                            type="number"
                            min={1}
                            max={12}
                            aria-label={t.routines.targetSets}
                            value={cfg.targetSets}
                            onChange={(e) =>
                              updateEditingDay(dayIdx, (d) => ({
                                ...d,
                                exercises: d.exercises.map((item, j) =>
                                  j === exIdx
                                    ? { ...item, targetSets: Math.max(1, parseInt(e.target.value, 10) || 1) }
                                    : item
                                ),
                              }))
                            }
                            className="font-mono-num min-h-[40px] w-14 rounded-lg border border-slate-300 bg-slate-50 px-2 text-center text-xs font-semibold dark:border-slate-700 dark:bg-[#0F141B]"
                          />
                          <span className="text-xs text-slate-400">×</span>
                          <input
                            type="text"
                            aria-label={t.routines.targetReps}
                            value={cfg.targetReps}
                            onChange={(e) =>
                              updateEditingDay(dayIdx, (d) => ({
                                ...d,
                                exercises: d.exercises.map((item, j) =>
                                  j === exIdx ? { ...item, targetReps: e.target.value } : item
                                ),
                              }))
                            }
                            className="font-mono-num min-h-[40px] w-16 rounded-lg border border-slate-300 bg-slate-50 px-2 text-center text-xs font-semibold dark:border-slate-700 dark:bg-[#0F141B]"
                          />
                          <button
                            type="button"
                            onClick={() => moveExercise(dayIdx, exIdx, -1)}
                            disabled={exIdx === 0}
                            aria-label={t.routines.moveUp}
                            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-500 disabled:opacity-30 dark:border-slate-700"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveExercise(dayIdx, exIdx, 1)}
                            disabled={exIdx === day.exercises.length - 1}
                            aria-label={t.routines.moveDown}
                            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-500 disabled:opacity-30 dark:border-slate-700"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSwapTarget({ dayIdx, exIdx, exercise: ex })}
                            aria-label={`${t.workout.swapExercise} ${ex.name[language]}`}
                            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-400"
                          >
                            <ArrowLeftRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateEditingDay(dayIdx, (d) => ({
                                ...d,
                                exercises: d.exercises.filter((_, j) => j !== exIdx),
                              }))
                            }
                            aria-label={t.common.delete}
                            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-400 hover:text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="space-y-5">
          {/* Split Overview Header Card */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {selectedSplit.isBuiltIn ? t.routines.builtIn : t.routines.custom} ·{' '}
                {selectedSplit.days.length} {t.dashboard.days}
              </div>
              <h2 className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
                {selectedSplit.name[language]}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedSplit.id !== activeSplitId ? (
                <button
                  type="button"
                  onClick={() => onSetActiveSplit(selectedSplit.id)}
                  className="min-h-[44px] rounded-xl bg-amber-600 px-4 text-xs font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 whitespace-nowrap"
                >
                  {t.routines.setAsActive}
                </button>
              ) : (
                <span className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <Check className="h-4 w-4" />
                  {t.routines.activeSplit}
                </span>
              )}

              <button
                type="button"
                onClick={() => startEditing(selectedSplit)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Edit3 className="h-3.5 w-3.5" />
                {t.routines.editSplit}
              </button>

              {!selectedSplit.isBuiltIn && (
                <button
                  type="button"
                  onClick={() => onDeleteSplit(selectedSplit.id)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-rose-500/40 px-3.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400 whitespace-nowrap"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t.common.delete}
                </button>
              )}
            </div>
          </div>

          {/* Weekly Schedule Strip */}
          <div className="grid grid-cols-7 gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#141A22]">
            {t.weekdays.map((wd, dow) => {
              const assignedId = selectedSplit.weeklySchedule[dow];
              const assignedDay = assignedId
                ? selectedSplit.days.find((d) => d.id === assignedId)
                : null;
              return (
                <div
                  key={dow}
                  className={`rounded-xl p-2 text-center ${
                    assignedDay
                      ? 'bg-amber-500/10 text-slate-900 dark:text-slate-100'
                      : 'bg-slate-50 text-slate-400 dark:bg-[#0F141B] dark:text-slate-500'
                  }`}
                >
                  <div className="text-[11px] font-bold">{wd}</div>
                  <div className="mt-1 truncate text-[10px]">
                    {assignedDay ? assignedDay.name[language].split(' ')[0] : t.history.rest}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Training Days Grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {selectedSplit.days.map((day, dayIdx) => (
              <div
                key={day.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {day.name[language]}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onStartDayWorkout(selectedSplit.id, day.id)}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 text-xs font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 whitespace-nowrap"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {t.routines.startThisDay}
                    </button>
                  </div>

                  <div className="mt-3 divide-y divide-slate-200 dark:divide-slate-800">
                    {day.exercises.map((cfg, exIdx) => {
                      const ex = exercisesById.get(cfg.exerciseId);
                      if (!ex) return null;
                      return (
                        <div
                          key={`${cfg.exerciseId}_${exIdx}`}
                          className="flex items-center justify-between gap-2 py-2.5"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                              {ex.name[language]}
                            </div>
                            <div className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                              {cfg.targetSets} × {cfg.targetReps} · {t.equipment[ex.equipment]}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSwapTarget({ dayIdx, exIdx, exercise: ex })}
                            aria-label={`${t.workout.swapExercise} ${ex.name[language]}`}
                            className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-lg bg-slate-100 px-2.5 text-xs font-semibold text-slate-700 hover:bg-amber-500/15 hover:text-amber-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-amber-400 whitespace-nowrap"
                          >
                            <ArrowLeftRight className="h-3.5 w-3.5" />
                            {t.workout.swapExercise}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Custom Routine Builder Modal */}
      {builderOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="builder-heading"
        >
          <form
            onSubmit={handleCreateCustomRoutine}
            className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-t-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#141A22] sm:rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <h2 id="builder-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {t.routines.builderTitle}
              </h2>
              <button
                type="button"
                onClick={() => setBuilderOpen(false)}
                aria-label={t.common.close}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              <div>
                <label htmlFor="custom-routine-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.routines.splitName}
                </label>
                <input
                  id="custom-routine-name"
                  type="text"
                  required
                  value={builderName}
                  onChange={(e) => {
                    setBuilderName(e.target.value);
                    setBuilderError('');
                  }}
                  placeholder="e.g. Hypertrophy 4-Day"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                />
                {builderError && <p className="mt-1 text-xs text-rose-500">{builderError}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.routines.daysPerWeek}
                </label>
                <div className="mt-1.5 grid grid-cols-7 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setBuilderDaysCount(n)}
                      className={`min-h-[44px] rounded-xl font-mono-num text-sm font-bold transition-colors ${
                        builderDaysCount === n
                          ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                {Array.from({ length: builderDaysCount }, (_, idx) => (
                  <div key={idx}>
                    <label className="block text-xs text-slate-500 dark:text-slate-400">
                      {t.routines.dayName} {idx + 1}
                    </label>
                    <input
                      type="text"
                      value={builderDayNames[idx]}
                      onChange={(e) => {
                        const copy = [...builderDayNames];
                        copy[idx] = e.target.value;
                        setBuilderDayNames(copy);
                      }}
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-200 p-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setBuilderOpen(false)}
                className="min-h-[46px] flex-1 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="min-h-[46px] flex-1 rounded-xl bg-amber-600 text-sm font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950"
              >
                {t.routines.saveRoutine}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Exercise Picker for Editing Split */}
      {pickerDayIdx !== null && editingSplit && (
        <ExercisePickerModal
          exercises={allExercises}
          language={language}
          onSelect={(ex) => {
            updateEditingDay(pickerDayIdx, (d) => ({
              ...d,
              exercises: [
                ...d.exercises,
                { exerciseId: ex.id, targetSets: 3, targetReps: '8-12', restSeconds: 90 },
              ],
            }));
            setPickerDayIdx(null);
          }}
          onClose={() => setPickerDayIdx(null)}
        />
      )}

      {/* Smart Swap Modal */}
      {swapTarget && (
        <SmartSwapModal
          currentExercise={swapTarget.exercise}
          allExercises={allExercises}
          language={language}
          onSelect={(replacement) =>
            handleQuickSwapInView(swapTarget.dayIdx, swapTarget.exIdx, replacement)
          }
          onClose={() => setSwapTarget(null)}
        />
      )}
    </div>
  );
};
