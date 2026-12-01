import React, { useMemo, useState } from 'react';
import { Plus, Search, Trash2, Upload, X } from 'lucide-react';
import type { EquipmentType, Exercise, Language, MuscleGroup } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { compressImageFile } from '../storage/db';
import { ExerciseVisual } from './svg/ExerciseVisual';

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

const EQUIPMENTS: EquipmentType[] = [
  'barbell',
  'dumbbell',
  'machine',
  'cable',
  'bodyweight',
  'kettlebell',
];

interface ExerciseLibraryViewProps {
  language: Language;
  exercises: Exercise[];
  onAddCustomExercise: (exercise: Exercise) => void;
  onDeleteCustomExercise: (id: string) => void;
}

export const ExerciseLibraryView: React.FC<ExerciseLibraryViewProps> = ({
  language,
  exercises,
  onAddCustomExercise,
  onDeleteCustomExercise,
}) => {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState('');
  const [muscleFilter, setMuscleFilter] = useState<MuscleGroup | 'all'>('all');
  const [equipmentFilter, setEquipmentFilter] = useState<EquipmentType | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Custom Exercise form state
  const [customName, setCustomName] = useState('');
  const [customMuscle, setCustomMuscle] = useState<MuscleGroup>('chest');
  const [customEquip, setCustomEquip] = useState<EquipmentType>('dumbbell');
  const [cue1, setCue1] = useState('');
  const [cue2, setCue2] = useState('');
  const [customPhoto, setCustomPhoto] = useState<string | undefined>(undefined);
  const [photoBusy, setPhotoBusy] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exercises.filter((ex) => {
      if (muscleFilter !== 'all' && ex.primaryMuscle !== muscleFilter) return false;
      if (equipmentFilter !== 'all' && ex.equipment !== equipmentFilter) return false;
      if (!q) return true;
      return (
        ex.name.en.toLowerCase().includes(q) ||
        ex.name.ar.toLowerCase().includes(q) ||
        ex.name.ja.toLowerCase().includes(q) ||
        t.muscles[ex.primaryMuscle].toLowerCase().includes(q) ||
        t.equipment[ex.equipment].toLowerCase().includes(q)
      );
    });
  }, [exercises, muscleFilter, equipmentFilter, query, t]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    try {
      const compressed = await compressImageFile(file);
      setCustomPhoto(compressed);
    } catch {
      // Ignore invalid photo
    } finally {
      setPhotoBusy(false);
    }
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customName.trim();
    if (!clean) return;
    const c1 = cue1.trim() || 'Set stable posture and brace core.';
    const c2 = cue2.trim() || 'Move weight under full control through full range.';
    const newEx: Exercise = {
      id: `custom_ex_${Date.now()}`,
      name: { en: clean, ar: clean, ja: clean },
      primaryMuscle: customMuscle,
      secondaryMuscles: [],
      equipment: customEquip,
      pattern: 'push_horizontal',
      cues: {
        en: [c1, c2],
        ar: [c1, c2],
        ja: [c1, c2],
      },
      customPhoto,
      isCustom: true,
    };
    onAddCustomExercise(newEx);
    setCustomName('');
    setCue1('');
    setCue2('');
    setCustomPhoto(undefined);
    setShowAddModal(false);
  };

  return (
    <div className="animate-tab-in space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {t.library.title}
          </h1>
          <p className="mt-0.5 font-mono-num text-xs text-slate-500 dark:text-slate-400">
            {filtered.length} {t.library.resultsCount}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-600 px-4 text-sm font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          {t.library.addCustomExercise}
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#141A22]">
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

        {/* Muscle filter bar */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setMuscleFilter('all')}
            className={`min-h-[38px] shrink-0 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
              muscleFilter === 'all'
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
              onClick={() => setMuscleFilter(m)}
              className={`min-h-[38px] shrink-0 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                muscleFilter === m
                  ? 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {t.muscles[m]}
            </button>
          ))}
        </div>

        {/* Equipment filter bar */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setEquipmentFilter('all')}
            className={`min-h-[36px] shrink-0 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
              equipmentFilter === 'all'
                ? 'bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-950'
                : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400'
            }`}
          >
            {t.common.all}
          </button>
          {EQUIPMENTS.map((eq) => (
            <button
              key={eq}
              type="button"
              onClick={() => setEquipmentFilter(eq)}
              className={`min-h-[36px] shrink-0 rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                equipmentFilter === eq
                  ? 'bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-950'
                  : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400'
              }`}
            >
              {t.equipment[eq]}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ex) => (
          <article
            key={ex.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#141A22]"
          >
            <ExerciseVisual exercise={ex} language={language} />

            <div className="mt-3 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-base font-bold leading-snug text-slate-900 dark:text-slate-100">
                  {ex.name[language]}
                </h2>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  <span>{t.muscles[ex.primaryMuscle]}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{t.equipment[ex.equipment]}</span>
                  {ex.isCustom && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {t.library.customTag}
                      </span>
                    </>
                  )}
                </div>
              </div>
              {ex.isCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteCustomExercise(ex.id)}
                  aria-label={`${t.common.delete} ${ex.name[language]}`}
                  className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {ex.secondaryMuscles.length > 0 && (
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                {t.library.secondary}:{' '}
                {ex.secondaryMuscles.map((m) => t.muscles[m]).join(', ')}
              </p>
            )}

            <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <p>1. {ex.cues[language][0]}</p>
              <p>2. {ex.cues[language][1]}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Add Custom Exercise Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-ex-heading"
        >
          <form
            onSubmit={handleCreateCustom}
            className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-t-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#141A22] sm:rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <h2 id="custom-ex-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {t.library.addCustomExercise}
              </h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label={t.common.close}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              <div>
                <label htmlFor="new-ex-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.library.exerciseName}
                </label>
                <input
                  id="new-ex-name"
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="new-ex-muscle" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t.library.primaryMuscle}
                  </label>
                  <select
                    id="new-ex-muscle"
                    value={customMuscle}
                    onChange={(e) => setCustomMuscle(e.target.value as MuscleGroup)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                  >
                    {MUSCLES.map((m) => (
                      <option key={m} value={m}>
                        {t.muscles[m]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="new-ex-equip" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t.library.equipmentType}
                  </label>
                  <select
                    id="new-ex-equip"
                    value={customEquip}
                    onChange={(e) => setCustomEquip(e.target.value as EquipmentType)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                  >
                    {EQUIPMENTS.map((eq) => (
                      <option key={eq} value={eq}>
                        {t.equipment[eq]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="new-ex-cue1" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.library.cue1}
                </label>
                <input
                  id="new-ex-cue1"
                  type="text"
                  value={cue1}
                  onChange={(e) => setCue1(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="new-ex-cue2" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.library.cue2}
                </label>
                <input
                  id="new-ex-cue2"
                  type="text"
                  value={cue2}
                  onChange={(e) => setCue2(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.library.uploadPhoto}
                </label>
                <label className="mt-1 flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 text-xs font-semibold text-slate-600 hover:border-amber-500 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-300">
                  <Upload className="h-4 w-4" />
                  <span>{photoBusy ? '...' : t.library.uploadPhoto}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {t.library.photoHint}
                </p>
                {customPhoto && (
                  <img
                    src={customPhoto}
                    alt="Preview"
                    className="mt-2 h-28 w-full rounded-xl object-cover"
                  />
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-200 p-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="min-h-[46px] flex-1 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="min-h-[46px] flex-1 rounded-xl bg-amber-600 text-sm font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950"
              >
                {t.common.save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
