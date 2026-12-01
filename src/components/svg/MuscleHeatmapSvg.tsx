import React, { useState } from 'react';
import type { Language, MuscleGroup } from '../../types';
import type { MuscleRecoveryInfo, RecoveryStatus } from '../../utils/calculations';
import { TRANSLATIONS } from '../../i18n/translations';

interface MuscleHeatmapSvgProps {
  recovery: Record<MuscleGroup, MuscleRecoveryInfo>;
  language: Language;
}

function fillForStatus(status: RecoveryStatus): string {
  switch (status) {
    case 'fatigued':
      return '#EF4444'; // Rose/Red 0-24h
    case 'recovering':
      return '#F59E0B'; // Amber 24-48h
    case 'recovered':
      return '#10B981'; // Emerald 48h+
  }
}

export const MuscleHeatmapSvg: React.FC<MuscleHeatmapSvgProps> = ({ recovery, language }) => {
  const t = TRANSLATIONS[language];
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup>('chest');

  const selected = recovery[selectedMuscle];

  const getFill = (m: MuscleGroup) => fillForStatus(recovery[m]?.status ?? 'recovered');
  const getOpacity = (m: MuscleGroup) => (selectedMuscle === m ? 1 : 0.78);

  const statusText =
    selected.status === 'fatigued'
      ? t.dashboard.fatigued
      : selected.status === 'recovering'
      ? t.dashboard.recovering
      : t.dashboard.recovered;

  const statusColorClass =
    selected.status === 'fatigued'
      ? 'text-rose-600 dark:text-rose-400'
      : selected.status === 'recovering'
      ? 'text-amber-600 dark:text-amber-400'
      : 'text-emerald-600 dark:text-emerald-400';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {/* Front View */}
        <div className="flex flex-col items-center rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B]">
          <span className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.frontView}
          </span>
          <svg
            viewBox="0 0 120 215"
            className="h-44 w-auto select-none"
            role="img"
            aria-label={t.dashboard.frontView}
          >
            {/* Head & Neck */}
            <circle cx="60" cy="18" r="11" className="fill-slate-300 dark:fill-slate-700" />
            <rect x="55" y="29" width="10" height="7" rx="3" className="fill-slate-300 dark:fill-slate-700" />
            {/* Torso base */}
            <path
              d="M40 37 L80 37 L77 104 L43 104 Z"
              className="fill-slate-200 dark:fill-slate-800"
            />
            {/* Shoulders */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.shoulders}
              onClick={() => setSelectedMuscle('shoulders')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('shoulders')}
              className="cursor-pointer outline-none"
            >
              <ellipse cx="33" cy="45" rx="9" ry="10" fill={getFill('shoulders')} fillOpacity={getOpacity('shoulders')} />
              <ellipse cx="87" cy="45" rx="9" ry="10" fill={getFill('shoulders')} fillOpacity={getOpacity('shoulders')} />
            </g>
            {/* Chest */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.chest}
              onClick={() => setSelectedMuscle('chest')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('chest')}
              className="cursor-pointer outline-none"
            >
              <rect x="41" y="40" width="18" height="19" rx="5" fill={getFill('chest')} fillOpacity={getOpacity('chest')} />
              <rect x="61" y="40" width="18" height="19" rx="5" fill={getFill('chest')} fillOpacity={getOpacity('chest')} />
            </g>
            {/* Biceps */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.biceps}
              onClick={() => setSelectedMuscle('biceps')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('biceps')}
              className="cursor-pointer outline-none"
            >
              <rect x="23" y="56" width="11" height="24" rx="5" fill={getFill('biceps')} fillOpacity={getOpacity('biceps')} />
              <rect x="86" y="56" width="11" height="24" rx="5" fill={getFill('biceps')} fillOpacity={getOpacity('biceps')} />
            </g>
            {/* Forearms */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.forearms}
              onClick={() => setSelectedMuscle('forearms')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('forearms')}
              className="cursor-pointer outline-none"
            >
              <rect x="20" y="83" width="10" height="26" rx="4" fill={getFill('forearms')} fillOpacity={getOpacity('forearms')} />
              <rect x="90" y="83" width="10" height="26" rx="4" fill={getFill('forearms')} fillOpacity={getOpacity('forearms')} />
            </g>
            {/* Abs */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.abs}
              onClick={() => setSelectedMuscle('abs')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('abs')}
              className="cursor-pointer outline-none"
            >
              <rect x="46" y="62" width="28" height="38" rx="6" fill={getFill('abs')} fillOpacity={getOpacity('abs')} />
            </g>
            {/* Quads */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.quads}
              onClick={() => setSelectedMuscle('quads')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('quads')}
              className="cursor-pointer outline-none"
            >
              <rect x="41" y="108" width="17" height="46" rx="7" fill={getFill('quads')} fillOpacity={getOpacity('quads')} />
              <rect x="62" y="108" width="17" height="46" rx="7" fill={getFill('quads')} fillOpacity={getOpacity('quads')} />
            </g>
            {/* Front Lower Legs */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.calves}
              onClick={() => setSelectedMuscle('calves')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('calves')}
              className="cursor-pointer outline-none"
            >
              <rect x="43" y="160" width="13" height="42" rx="5" fill={getFill('calves')} fillOpacity={getOpacity('calves')} />
              <rect x="64" y="160" width="13" height="42" rx="5" fill={getFill('calves')} fillOpacity={getOpacity('calves')} />
            </g>
          </svg>
        </div>

        {/* Back View */}
        <div className="flex flex-col items-center rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B]">
          <span className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.backView}
          </span>
          <svg
            viewBox="0 0 120 215"
            className="h-44 w-auto select-none"
            role="img"
            aria-label={t.dashboard.backView}
          >
            <circle cx="60" cy="18" r="11" className="fill-slate-300 dark:fill-slate-700" />
            <rect x="55" y="29" width="10" height="7" rx="3" className="fill-slate-300 dark:fill-slate-700" />
            <path
              d="M40 37 L80 37 L77 104 L43 104 Z"
              className="fill-slate-200 dark:fill-slate-800"
            />
            {/* Rear Shoulders */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.shoulders}
              onClick={() => setSelectedMuscle('shoulders')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('shoulders')}
              className="cursor-pointer outline-none"
            >
              <ellipse cx="33" cy="45" rx="9" ry="10" fill={getFill('shoulders')} fillOpacity={getOpacity('shoulders')} />
              <ellipse cx="87" cy="45" rx="9" ry="10" fill={getFill('shoulders')} fillOpacity={getOpacity('shoulders')} />
            </g>
            {/* Back (Traps + Lats) */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.back}
              onClick={() => setSelectedMuscle('back')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('back')}
              className="cursor-pointer outline-none"
            >
              <path
                d="M41 38 L79 38 L75 94 L45 94 Z"
                fill={getFill('back')}
                fillOpacity={getOpacity('back')}
              />
            </g>
            {/* Triceps */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.triceps}
              onClick={() => setSelectedMuscle('triceps')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('triceps')}
              className="cursor-pointer outline-none"
            >
              <rect x="23" y="56" width="11" height="25" rx="5" fill={getFill('triceps')} fillOpacity={getOpacity('triceps')} />
              <rect x="86" y="56" width="11" height="25" rx="5" fill={getFill('triceps')} fillOpacity={getOpacity('triceps')} />
            </g>
            {/* Forearms back */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.forearms}
              onClick={() => setSelectedMuscle('forearms')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('forearms')}
              className="cursor-pointer outline-none"
            >
              <rect x="20" y="84" width="10" height="25" rx="4" fill={getFill('forearms')} fillOpacity={getOpacity('forearms')} />
              <rect x="90" y="84" width="10" height="25" rx="4" fill={getFill('forearms')} fillOpacity={getOpacity('forearms')} />
            </g>
            {/* Glutes */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.glutes}
              onClick={() => setSelectedMuscle('glutes')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('glutes')}
              className="cursor-pointer outline-none"
            >
              <rect x="41" y="98" width="18" height="22" rx="8" fill={getFill('glutes')} fillOpacity={getOpacity('glutes')} />
              <rect x="61" y="98" width="18" height="22" rx="8" fill={getFill('glutes')} fillOpacity={getOpacity('glutes')} />
            </g>
            {/* Hamstrings */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.hamstrings}
              onClick={() => setSelectedMuscle('hamstrings')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('hamstrings')}
              className="cursor-pointer outline-none"
            >
              <rect x="42" y="123" width="16" height="33" rx="6" fill={getFill('hamstrings')} fillOpacity={getOpacity('hamstrings')} />
              <rect x="62" y="123" width="16" height="33" rx="6" fill={getFill('hamstrings')} fillOpacity={getOpacity('hamstrings')} />
            </g>
            {/* Calves */}
            <g
              role="button"
              tabIndex={0}
              aria-label={t.muscles.calves}
              onClick={() => setSelectedMuscle('calves')}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedMuscle('calves')}
              className="cursor-pointer outline-none"
            >
              <ellipse cx="49" cy="179" rx="7.5" ry="20" fill={getFill('calves')} fillOpacity={getOpacity('calves')} />
              <ellipse cx="71" cy="179" rx="7.5" ry="20" fill={getFill('calves')} fillOpacity={getOpacity('calves')} />
            </g>
          </svg>
        </div>
      </div>

      {/* Selected muscle inspection bar (explicit text + status, never color alone) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {t.muscles[selectedMuscle]}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className={`font-medium ${statusColorClass}`}>{statusText}</span>
        </div>
        <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
          {selected.hoursSinceTrained !== null
            ? `${selected.hoursSinceTrained}${t.common.hoursAgo}`
            : t.common.ready}
        </span>
      </div>

      {/* Legend with text labels */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-rose-500" />
          {t.dashboard.fatigued}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-amber-500" />
          {t.dashboard.recovering}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-emerald-500" />
          {t.dashboard.recovered}
        </span>
      </div>
    </div>
  );
};
