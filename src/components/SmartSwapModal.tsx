import React, { useMemo } from 'react';
import { ArrowLeftRight, X } from 'lucide-react';
import type { Exercise, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { getSmartSwapAlternatives } from '../utils/smartSwap';
import { ExerciseVisual } from './svg/ExerciseVisual';

interface SmartSwapModalProps {
  currentExercise: Exercise;
  allExercises: Exercise[];
  language: Language;
  onSelect: (replacement: Exercise) => void;
  onClose: () => void;
}

export const SmartSwapModal: React.FC<SmartSwapModalProps> = ({
  currentExercise,
  allExercises,
  language,
  onSelect,
  onClose,
}) => {
  const t = TRANSLATIONS[language];

  const swapResult = useMemo(
    () => getSmartSwapAlternatives(currentExercise, allExercises, 5),
    [currentExercise, allExercises]
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="smart-swap-heading"
    >
      <div className="flex max-h-[88vh] w-full max-w-xl flex-col rounded-t-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#141A22] sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="min-w-0">
            <h2
              id="smart-swap-heading"
              className="text-lg font-bold text-slate-900 dark:text-slate-100"
            >
              {t.workout.smartSwapTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {currentExercise.name[language]} · {t.muscles[currentExercise.primaryMuscle]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t.workout.smartSwapSubtitle}
          </p>

          {swapResult.groupedByEquipment.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.workout.noAlternatives}
            </p>
          ) : (
            swapResult.groupedByEquipment.map((group) => (
              <div key={group.equipment} className="space-y-2.5">
                <h3 className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                  {t.equipment[group.equipment]}
                </h3>
                <div className="space-y-2">
                  {group.exercises.map((ex) => (
                    <div
                      key={ex.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0F141B]"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <ExerciseVisual
                          exercise={ex}
                          language={language}
                          compact
                          showFrameToggle={false}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {ex.name[language]}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {t.muscles[ex.primaryMuscle]} · {t.equipment[ex.equipment]}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelect(ex)}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 whitespace-nowrap"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                        {t.workout.selectReplacement}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
