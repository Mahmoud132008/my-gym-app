import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Search, Trash2 } from 'lucide-react';
import type { Exercise, Language, SplitRoutine, WeightUnit, WorkoutSession } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  calculateConsistencyStats,
  formatDateISO,
  kgToUnit,
} from '../utils/calculations';

interface HistoryScheduleViewProps {
  language: Language;
  unit: WeightUnit;
  activeSplit: SplitRoutine;
  allExercises: Exercise[];
  sessions: WorkoutSession[];
  onDeleteSession: (id: string) => void;
}

export const HistoryScheduleView: React.FC<HistoryScheduleViewProps> = ({
  language,
  unit,
  activeSplit,
  allExercises,
  sessions,
  onDeleteSession,
}) => {
  const t = TRANSLATIONS[language];
  const exercisesById = useMemo(
    () => new Map(allExercises.map((e) => [e.id, e])),
    [allExercises]
  );

  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(sessions[0]?.id ?? null);

  const sessionsByDate = useMemo(() => {
    const map = new Map<string, WorkoutSession[]>();
    for (const s of sessions) {
      const list = map.get(s.date) ?? [];
      list.push(s);
      map.set(s.date, list);
    }
    return map;
  }, [sessions]);

  const consistency = useMemo(
    () => calculateConsistencyStats(sessions, activeSplit.weeklySchedule),
    [sessions, activeSplit.weeklySchedule]
  );

  // Build calendar cells for current month
  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ date: Date | null; iso: string | null }> = [];
    for (let i = 0; i < startOffset; i++) cells.push({ date: null, iso: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewYear, viewMonth, d);
      cells.push({ date: dt, iso: formatDateISO(dt) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  // 12-week GitHub-style activity heatmap (84 days ending today)
  const heatmapDays = useMemo(() => {
    const days: Array<{ iso: string; count: number; volume: number }> = [];
    for (let i = 83; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = formatDateISO(d);
      const list = sessionsByDate.get(iso) ?? [];
      days.push({
        iso,
        count: list.length,
        volume: list.reduce((sum, s) => sum + s.totalVolumeKg, 0),
      });
    }
    return days;
  }, [sessionsByDate]);

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sorted = [...sessions].sort((a, b) => b.endedAt - a.endedAt);
    if (!q) return sorted;
    return sorted.filter((s) => {
      if (s.dayName.toLowerCase().includes(q) || s.date.includes(q)) return true;
      return s.exercises.some((ex) => {
        const meta = exercisesById.get(ex.exerciseId);
        if (!meta) return false;
        return (
          meta.name.en.toLowerCase().includes(q) ||
          meta.name.ar.toLowerCase().includes(q) ||
          meta.name.ja.toLowerCase().includes(q)
        );
      });
    });
  }, [sessions, searchQuery, exercisesById]);

  const monthLabel = new Intl.DateTimeFormat(
    language === 'ar' ? 'ar-EG' : language === 'ja' ? 'ja-JP' : 'en-US',
    { month: 'long', year: 'numeric' }
  ).format(new Date(viewYear, viewMonth, 1));

  const todayISO = formatDateISO(now);

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  return (
    <div className="animate-tab-in space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {t.history.title}
        </h1>
        <div className="flex items-center gap-4 text-sm">
          <span className="font-mono-num font-bold text-amber-700 dark:text-amber-400">
            {consistency.currentStreak} {t.dashboard.days} {t.dashboard.streak}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono-num font-bold text-emerald-600 dark:text-emerald-400">
            {consistency.monthlyCompletionPct}% {t.dashboard.monthlyConsistency}
          </span>
        </div>
      </div>

      {/* Calendar + 12-Week Heatmap */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Monthly Calendar */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22] lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {monthLabel}
            </h2>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {t.weekdays.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell, idx) => {
              if (!cell.date || !cell.iso) {
                return <div key={`empty_${idx}`} className="h-11" />;
              }
              const done = (sessionsByDate.get(cell.iso)?.length ?? 0) > 0;
              const planned = Boolean(activeSplit.weeklySchedule[cell.date.getDay()]);
              const isToday = cell.iso === todayISO;

              let cellClass = 'bg-slate-50 text-slate-500 dark:bg-[#0F141B] dark:text-slate-500';
              if (done) {
                cellClass = 'bg-emerald-600 text-white font-bold';
              } else if (planned) {
                cellClass = 'bg-amber-500/15 text-amber-800 dark:text-amber-300 font-semibold';
              }

              return (
                <div
                  key={cell.iso}
                  className={`flex h-11 flex-col items-center justify-center rounded-xl font-mono-num text-xs ${cellClass} ${
                    isToday ? 'ring-2 ring-amber-500 ring-offset-1 dark:ring-offset-[#141A22]' : ''
                  }`}
                >
                  <span>{cell.date.getDate()}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded bg-emerald-600" />
              {t.history.completed}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded bg-amber-500/30" />
              {t.history.planned}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded bg-slate-200 dark:bg-slate-800" />
              {t.history.rest}
            </span>
          </div>
        </section>

        {/* 12-Week Activity Heatmap */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22] lg:col-span-5">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t.history.activityHeatmap}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {sessions.length} {t.dashboard.sessionsThisMonth}
            </p>
            <div className="mt-4 grid grid-cols-12 gap-1.5" dir="ltr">
              {heatmapDays.map((d) => {
                let bg = 'bg-slate-100 dark:bg-slate-800/80';
                if (d.count > 0 && d.volume > 5000) bg = 'bg-emerald-500';
                else if (d.count > 0) bg = 'bg-emerald-500/60';
                return (
                  <div
                    key={d.iso}
                    title={`${d.iso}: ${d.count}`}
                    className={`aspect-square rounded-sm ${bg}`}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {activeSplit.name[language]}
          </div>
        </section>
      </div>

      {/* Searchable Workout History Log */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {t.history.workoutLog}
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.history.searchHistory}
              className="min-h-[42px] w-full rounded-xl border border-slate-300 bg-slate-50 py-1.5 pe-3 ps-9 text-xs dark:border-slate-700 dark:bg-[#0F141B]"
            />
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.history.noSessions}
          </p>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredSessions.map((s) => {
              const isOpen = expandedId === s.id;
              return (
                <div key={s.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : s.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[48px] min-w-0 flex-1 items-center justify-between gap-3 text-start"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                          {s.dayName}
                        </div>
                        <div className="font-mono-num mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {s.date} · {s.durationMinutes} {t.common.minutes} ·{' '}
                          {kgToUnit(s.totalVolumeKg, unit)} {unit} · {s.estimatedCalories}{' '}
                          {t.common.kcal}
                        </div>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteSession(s.id)}
                      aria-label={`${t.history.deleteSession} ${s.date}`}
                      className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-3 space-y-2.5 rounded-xl bg-slate-50 p-3 dark:bg-[#0F141B]">
                      {s.exercises.map((ex, i) => {
                        const meta = exercisesById.get(ex.exerciseId);
                        const completedSets = ex.sets.filter((set) => set.completed);
                        return (
                          <div key={`${ex.exerciseId}_${i}`} className="text-xs">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              {meta ? meta.name[language] : ex.exerciseId}
                            </div>
                            <div className="font-mono-num mt-1 flex flex-wrap gap-x-3 gap-y-1 text-slate-600 dark:text-slate-400">
                              {completedSets.map((set, j) => (
                                <span key={set.id}>
                                  {j + 1}. {kgToUnit(set.weight, unit)}
                                  {unit} × {set.reps}
                                  {set.tag !== 'N' ? ` (${t.setTags[set.tag].short})` : ''}
                                  {set.isPR ? ` [${t.workout.prBadge}]` : ''}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
