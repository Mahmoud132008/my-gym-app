import React, { useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import type { Exercise, Language, MuscleGroup } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

const MUSCLES: MuscleGroup[] = [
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

interface ExercisePickerModalProps {
  exercises: Exercise[];
  language: Language;
  onSelect: (exercise: Exercise) => void;
  onClose: () => void;
}

export const ExercisePickerModal: React.FC<ExercisePickerModalProps> = ({
  exercises,
  language,
  onSelect,
  onClose,
}) => {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState<MuscleGroup | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exercises.filter((ex) => {
      if (muscle !== 'all' && ex.primaryMuscle !== muscle) return false;
      if (!q) return true;
      return (
        ex.name.en.toLowerCase().includes(q) ||
        ex.name.ar.toLowerCase().includes(q) ||
        ex.name.ja.toLowerCase().includes(q) ||
        t.muscles[ex.primaryMuscle].toLowerCase().includes(q) ||
        t.equipment[ex.equipment].toLowerCase().includes(q)
      );
    });
  }, [exercises, muscle, query, t]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="picker-heading"
    >
      <div className="flex max-h-[88vh] w-full max-w-xl flex-col rounded-t-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#141A22] sm:rounded-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 id="picker-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t.workout.addExercise}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 border-b border-slate-200 p-4 dark:border-slate-800">
          <div className="relative">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.library.searchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pe-4 ps-10 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setMuscle('all')}
              className={`min-h-[38px] shrink-0 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                muscle === 'all'
                  ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {t.common.all}
            </button>
            {MUSCLES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMuscle(m)}
                className={`min-h-[38px] shrink-0 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                  muscle === m
                    ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {t.muscles[m]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 divide-y divide-slate-200 overflow-y-auto px-4 dark:divide-slate-800">
          {filtered.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => onSelect(ex)}
              className="flex min-h-[56px] w-full items-center justify-between gap-3 py-3 text-start transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {ex.name[language]}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {t.muscles[ex.primaryMuscle]} · {t.equipment[ex.equipment]}
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-amber-600 dark:bg-slate-800 dark:text-amber-400">
                <Plus className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
