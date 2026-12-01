import React, { useState } from 'react';
import type { EquipmentType, Exercise, Language, MuscleGroup } from '../../types';
import { getExerciseImageUrl } from '../../data/exercises';
import { TRANSLATIONS } from '../../i18n/translations';

interface ExerciseVisualProps {
  exercise: Exercise;
  language: Language;
  compact?: boolean;
  showFrameToggle?: boolean;
}

function getMuscleHighlightCoords(muscle: MuscleGroup): Array<{ cx: number; cy: number; rx: number; ry: number }> {
  switch (muscle) {
    case 'chest':
      return [
        { cx: 42, cy: 36, rx: 7, ry: 5 },
        { cx: 58, cy: 36, rx: 7, ry: 5 },
      ];
    case 'back':
      return [
        { cx: 42, cy: 38, rx: 7, ry: 9 },
        { cx: 58, cy: 38, rx: 7, ry: 9 },
      ];
    case 'shoulders':
      return [
        { cx: 31, cy: 32, rx: 5, ry: 5 },
        { cx: 69, cy: 32, rx: 5, ry: 5 },
      ];
    case 'biceps':
      return [
        { cx: 27, cy: 44, rx: 4, ry: 7 },
        { cx: 73, cy: 44, rx: 4, ry: 7 },
      ];
    case 'triceps':
      return [
        { cx: 27, cy: 45, rx: 4, ry: 7 },
        { cx: 73, cy: 45, rx: 4, ry: 7 },
      ];
    case 'forearms':
      return [
        { cx: 23, cy: 58, rx: 3.5, ry: 7 },
        { cx: 77, cy: 58, rx: 3.5, ry: 7 },
      ];
    case 'abs':
      return [{ cx: 50, cy: 49, rx: 8, ry: 10 }];
    case 'quads':
      return [
        { cx: 42, cy: 71, rx: 6, ry: 11 },
        { cx: 58, cy: 71, rx: 6, ry: 11 },
      ];
    case 'hamstrings':
      return [
        { cx: 42, cy: 72, rx: 5.5, ry: 10 },
        { cx: 58, cy: 72, rx: 5.5, ry: 10 },
      ];
    case 'glutes':
      return [
        { cx: 43, cy: 61, rx: 6.5, ry: 5.5 },
        { cx: 57, cy: 61, rx: 6.5, ry: 5.5 },
      ];
    case 'calves':
      return [
        { cx: 42, cy: 90, rx: 4, ry: 8 },
        { cx: 58, cy: 90, rx: 4, ry: 8 },
      ];
    case 'cardio':
      return [{ cx: 50, cy: 37, rx: 9, ry: 7 }];
  }
}

function EquipmentGlyph({ equipment }: { equipment: EquipmentType }) {
  switch (equipment) {
    case 'barbell':
      return (
        <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <line x1="8" y1="16" x2="40" y2="16" />
          <line x1="13" y1="8" x2="13" y2="24" strokeWidth="4" />
          <line x1="35" y1="8" x2="35" y2="24" strokeWidth="4" />
          <line x1="9" y1="11" x2="9" y2="21" strokeWidth="2.5" />
          <line x1="39" y1="11" x2="39" y2="21" strokeWidth="2.5" />
        </g>
      );
    case 'dumbbell':
      return (
        <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <line x1="14" y1="16" x2="34" y2="16" />
          <rect x="11" y="9" width="5" height="14" rx="1.5" fill="currentColor" />
          <rect x="32" y="9" width="5" height="14" rx="1.5" fill="currentColor" />
        </g>
      );
    case 'kettlebell':
      return (
        <g stroke="currentColor" strokeWidth="2.4" fill="none">
          <path d="M18 12 C18 6, 30 6, 30 12" />
          <circle cx="24" cy="20" r="8" fill="currentColor" fillOpacity="0.22" />
        </g>
      );
    case 'cable':
      return (
        <g stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <circle cx="24" cy="8" r="4" />
          <line x1="24" y1="12" x2="24" y2="22" />
          <path d="M16 25 L24 22 L32 25" />
        </g>
      );
    case 'machine':
      return (
        <g stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <rect x="12" y="6" width="24" height="20" rx="3" />
          <line x1="16" y1="12" x2="32" y2="12" />
          <line x1="16" y1="18" x2="32" y2="18" />
        </g>
      );
    case 'bodyweight':
      return (
        <g stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <circle cx="24" cy="8" r="3.5" fill="currentColor" />
          <path d="M14 16 L24 14 L34 16 M24 14 L24 23 M18 28 L24 23 L30 28" />
        </g>
      );
  }
}

export const ExerciseSchematicSvg: React.FC<{
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: EquipmentType;
  muscleLabel: string;
  equipmentLabel: string;
}> = ({ primaryMuscle, secondaryMuscles, equipment, muscleLabel, equipmentLabel }) => {
  const primaryCoords = getMuscleHighlightCoords(primaryMuscle);
  const secondaryCoords = secondaryMuscles.flatMap((m) => getMuscleHighlightCoords(m));

  return (
    <div className="relative flex h-full w-full items-center justify-between gap-2 bg-slate-100 px-3 py-2 text-slate-700 dark:bg-[#141A22] dark:text-slate-300">
      <svg
        viewBox="0 0 100 108"
        className="h-full max-h-28 w-auto shrink-0"
        aria-hidden="true"
      >
        {/* Clean anatomical silhouette */}
        <circle cx="50" cy="14" r="8" className="fill-slate-300 dark:fill-slate-700" />
        <path
          d="M35 26 C35 23, 65 23, 65 26 L68 58 L61 62 L62 100 L54 100 L51 68 L49 68 L46 100 L38 100 L39 62 L32 58 Z"
          className="fill-slate-300 dark:fill-slate-700"
        />
        <path
          d="M34 27 L22 52 L26 65 L32 63 L31 48 L36 36 Z M66 27 L78 52 L74 65 L68 63 L69 48 L64 36 Z"
          className="fill-slate-300 dark:fill-slate-700"
        />
        {/* Secondary muscles */}
        {secondaryCoords.map((c, i) => (
          <ellipse
            key={`s_${i}`}
            cx={c.cx}
            cy={c.cy}
            rx={c.rx}
            ry={c.ry}
            className="fill-amber-500/35"
          />
        ))}
        {/* Primary target muscle */}
        {primaryCoords.map((c, i) => (
          <ellipse
            key={`p_${i}`}
            cx={c.cx}
            cy={c.cy}
            rx={c.rx}
            ry={c.ry}
            className="fill-amber-500"
          />
        ))}
      </svg>

      <div className="flex min-w-0 flex-1 flex-col items-end justify-center gap-1 text-end">
        <svg viewBox="0 0 48 32" className="h-8 w-12 text-amber-600 dark:text-amber-400" aria-hidden="true">
          <EquipmentGlyph equipment={equipment} />
        </svg>
        <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
          {muscleLabel}
        </span>
        <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">
          {equipmentLabel}
        </span>
      </div>
    </div>
  );
};

export const ExerciseVisual: React.FC<ExerciseVisualProps> = ({
  exercise,
  language,
  compact = false,
  showFrameToggle = true,
}) => {
  const [frame, setFrame] = useState<0 | 1>(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const t = TRANSLATIONS[language];

  const imgSrc = exercise.customPhoto
    ? exercise.customPhoto
    : exercise.imageSlug
    ? getExerciseImageUrl(exercise.imageSlug, frame)
    : null;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#141A22] ${
        compact ? 'h-24 w-32 shrink-0' : 'h-44 w-full'
      }`}
    >
      {/* Guaranteed instant inline SVG anatomical fallback underneath */}
      <ExerciseSchematicSvg
        primaryMuscle={exercise.primaryMuscle}
        secondaryMuscles={exercise.secondaryMuscles}
        equipment={exercise.equipment}
        muscleLabel={t.muscles[exercise.primaryMuscle]}
        equipmentLabel={t.equipment[exercise.equipment]}
      />

      {/* Lazy-loaded public-domain exercise photo or compressed custom photo */}
      {imgSrc && !imgError && (
        <img
          src={imgSrc}
          alt={exercise.name[language]}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setImgLoaded(true)}
          onError={() => {
            setImgError(true);
            setImgLoaded(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Start / End Posture Frame Switcher (when free-exercise-db image loaded) */}
      {!compact && showFrameToggle && exercise.imageSlug && !exercise.customPhoto && imgLoaded && !imgError && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pb-2 pt-5">
          <span className="text-[11px] font-medium text-slate-200">
            {frame === 0 ? t.workout.startPos : t.workout.endPos}
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-black/50 p-0.5">
            <button
              type="button"
              onClick={() => setFrame(0)}
              className={`min-h-[30px] rounded-md px-2.5 text-xs font-medium transition-colors ${
                frame === 0 ? 'bg-amber-500 text-slate-950' : 'text-slate-200 hover:text-white'
              }`}
            >
              1
            </button>
            <button
              type="button"
              onClick={() => setFrame(1)}
              className={`min-h-[30px] rounded-md px-2.5 text-xs font-medium transition-colors ${
                frame === 1 ? 'bg-amber-500 text-slate-950' : 'text-slate-200 hover:text-white'
              }`}
            >
              2
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
