import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  CalendarDays,
  Dumbbell,
  Flame,
  Home,
  LayoutList,
  Wrench,
} from 'lucide-react';
import type {
  ActiveWorkoutDraft,
  AppSettings,
  AppTab,
  BodyWeightEntry,
  CalorieLogEntry,
  Exercise,
  FullBackupPayload,
  SplitRoutine,
  UserProfile,
  WaterLogEntry,
  WorkoutSession,
} from './types';
import { BUILTIN_EXERCISES } from './data/exercises';
import { BUILTIN_SPLITS, DEFAULT_USER_PROFILE } from './data/splits';
import { TRANSLATIONS } from './i18n/translations';
import {
  dbStore,
  loadAppState,
  loadSettingsSync,
  saveSettingsSync,
} from './storage/db';
import { formatDateISO, getHistoricalExerciseBest } from './utils/calculations';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { DashboardView } from './components/DashboardView';
import { ActiveWorkoutView } from './components/ActiveWorkoutView';
import { RoutinesView } from './components/RoutinesView';
import { ExerciseLibraryView } from './components/ExerciseLibraryView';
import { NutritionAndWeightView } from './components/NutritionAndWeightView';
import { HistoryScheduleView } from './components/HistoryScheduleView';
import { ToolsAndSettingsView } from './components/ToolsAndSettingsView';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettingsSync());
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [loaded, setLoaded] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [customExercises, setCustomExercises] = useState<Exercise[]>([]);
  const [splits, setSplits] = useState<SplitRoutine[]>(BUILTIN_SPLITS);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [calories, setCalories] = useState<CalorieLogEntry[]>([]);
  const [weights, setWeights] = useState<BodyWeightEntry[]>([]);
  const [waterLogs, setWaterLogs] = useState<WaterLogEntry[]>([]);
  const [activeDraft, setActiveDraft] = useState<ActiveWorkoutDraft | null>(null);

  const isOnline = useOnlineStatus();
  const t = TRANSLATIONS[settings.language];

  // Hydrate IndexedDB state on startup
  useEffect(() => {
    let active = true;
    loadAppState().then((state) => {
      if (!active) return;
      setProfile(state.profile);
      setCustomExercises(state.customExercises);
      setSplits(state.splits);
      setSessions(state.sessions);
      setCalories(state.calories);
      setWeights(state.weights);
      setWaterLogs(state.waterLogs);
      setActiveDraft(state.activeDraft);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Sync theme, RTL/LTR direction, lang, ultraLite class, and meta theme-color
  useEffect(() => {
    const html = document.documentElement;
    if (settings.theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    html.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
    html.lang = settings.language;
    if (settings.ultraLite) {
      html.classList.add('ultra-lite');
    } else {
      html.classList.remove('ultra-lite');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', settings.theme === 'dark' ? '#0B0F14' : '#F6F7F9');
    }
    saveSettingsSync(settings);
  }, [settings]);

  const allExercises = useMemo(
    () => [...customExercises, ...BUILTIN_EXERCISES],
    [customExercises]
  );

  const activeSplit = useMemo(
    () => splits.find((s) => s.id === settings.activeSplitId) ?? splits[0],
    [splits, settings.activeSplitId]
  );

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateProfile = useCallback((next: UserProfile) => {
    setProfile(next);
    dbStore.saveProfile(next);
  }, []);

  const updateDraft = useCallback((next: ActiveWorkoutDraft | null) => {
    setActiveDraft(next);
    dbStore.saveActiveDraft(next);
  }, []);

  const startDayWorkout = useCallback(
    (splitId: string, dayId: string) => {
      const sp = splits.find((s) => s.id === splitId) ?? activeSplit;
      const day = sp.days.find((d) => d.id === dayId) ?? sp.days[0];
      if (!day) return;

      const exercises = day.exercises.map((cfg) => {
        const hist = getHistoricalExerciseBest(cfg.exerciseId, sessions);
        const targetRepsNum = parseInt(cfg.targetReps, 10) || 10;
        const sets = Array.from({ length: cfg.targetSets }, (_, i) => {
          const prev = hist.lastSets[i] ?? hist.lastSets[0];
          return {
            id: `set_${Date.now()}_${cfg.exerciseId}_${i}`,
            weight: prev?.weight ?? 20,
            reps: prev?.reps ?? targetRepsNum,
            tag: 'N' as const,
            completed: false,
          };
        });
        return { exerciseId: cfg.exerciseId, sets };
      });

      const draft: ActiveWorkoutDraft = {
        splitId: sp.id,
        dayId: day.id,
        dayName: day.name[settings.language],
        startedAt: Date.now(),
        intensity: 'moderate',
        exercises,
      };
      updateDraft(draft);
      setActiveTab('workout');
    },
    [splits, activeSplit, sessions, settings.language, updateDraft]
  );

  const startFreestyleWorkout = useCallback(() => {
    const draft: ActiveWorkoutDraft = {
      splitId: 'freestyle',
      dayId: 'freestyle',
      dayName: t.dashboard.quickEmptyWorkout,
      startedAt: Date.now(),
      intensity: 'moderate',
      exercises: [],
    };
    updateDraft(draft);
    setActiveTab('workout');
  }, [t.dashboard.quickEmptyWorkout, updateDraft]);

  const handleCompleteSession = useCallback(
    (session: WorkoutSession) => {
      setSessions((prev) => {
        const next = [session, ...prev];
        dbStore.saveSessions(next);
        return next;
      });
      updateDraft(null);
      setActiveTab('history');
    },
    [updateDraft]
  );

  const handleDeleteSession = useCallback((id: string) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      dbStore.saveSessions(next);
      return next;
    });
  }, []);

  const handleSaveSplit = useCallback((split: SplitRoutine) => {
    setSplits((prev) => {
      const exists = prev.some((s) => s.id === split.id);
      const next = exists ? prev.map((s) => (s.id === split.id ? split : s)) : [...prev, split];
      dbStore.saveSplits(next);
      return next;
    });
  }, []);

  const handleDeleteSplit = useCallback(
    (splitId: string) => {
      setSplits((prev) => {
        const next = prev.filter((s) => s.id !== splitId);
        const safe = next.length > 0 ? next : BUILTIN_SPLITS;
        dbStore.saveSplits(safe);
        if (settings.activeSplitId === splitId) {
          updateSettings({ activeSplitId: safe[0].id });
        }
        return safe;
      });
    },
    [settings.activeSplitId, updateSettings]
  );

  const handleAddCustomExercise = useCallback((exercise: Exercise) => {
    setCustomExercises((prev) => {
      const next = [exercise, ...prev];
      dbStore.saveCustomExercises(next);
      return next;
    });
  }, []);

  const handleDeleteCustomExercise = useCallback((id: string) => {
    setCustomExercises((prev) => {
      const next = prev.filter((e) => e.id !== id);
      dbStore.saveCustomExercises(next);
      return next;
    });
  }, []);

  const handleAddCalorie = useCallback((entry: CalorieLogEntry) => {
    setCalories((prev) => {
      const next = [entry, ...prev];
      dbStore.saveCalories(next);
      return next;
    });
  }, []);

  const handleDeleteCalorie = useCallback((id: string) => {
    setCalories((prev) => {
      const next = prev.filter((c) => c.id !== id);
      dbStore.saveCalories(next);
      return next;
    });
  }, []);

  const handleAddWeight = useCallback((weightKg: number, date: string) => {
    setWeights((prev) => {
      const withoutDate = prev.filter((w) => w.date !== date);
      const next = [...withoutDate, { id: `w_${Date.now()}`, date, weightKg }];
      dbStore.saveWeights(next);
      return next;
    });
  }, []);

  const handleDeleteWeight = useCallback((id: string) => {
    setWeights((prev) => {
      const next = prev.filter((w) => w.id !== id);
      dbStore.saveWeights(next);
      return next;
    });
  }, []);

  const handleAddWater = useCallback((deltaMl: number) => {
    const todayISO = formatDateISO(new Date());
    setWaterLogs((prev) => {
      const existing = prev.find((w) => w.date === todayISO);
      const next = existing
        ? prev.map((w) => (w.date === todayISO ? { ...w, amountMl: w.amountMl + deltaMl } : w))
        : [...prev, { date: todayISO, amountMl: deltaMl }];
      dbStore.saveWaterLogs(next);
      return next;
    });
  }, []);

  const handleResetWater = useCallback(() => {
    const todayISO = formatDateISO(new Date());
    setWaterLogs((prev) => {
      const next = prev.map((w) => (w.date === todayISO ? { ...w, amountMl: 0 } : w));
      dbStore.saveWaterLogs(next);
      return next;
    });
  }, []);

  const handleExportBackup = useCallback((): FullBackupPayload => {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      settings,
      profile,
      customExercises,
      splits,
      sessions,
      calories,
      weights,
      waterLogs,
    };
  }, [settings, profile, customExercises, splits, sessions, calories, weights, waterLogs]);

  const handleImportBackup = useCallback((payload: FullBackupPayload) => {
    setSettings((prev) => ({ ...prev, ...payload.settings }));
    setProfile(payload.profile);
    setCustomExercises(payload.customExercises ?? []);
    setSplits(payload.splits.length > 0 ? payload.splits : BUILTIN_SPLITS);
    setSessions(payload.sessions ?? []);
    setCalories(payload.calories ?? []);
    setWeights(payload.weights ?? []);
    setWaterLogs(payload.waterLogs ?? []);

    dbStore.saveProfile(payload.profile);
    dbStore.saveCustomExercises(payload.customExercises ?? []);
    dbStore.saveSplits(payload.splits.length > 0 ? payload.splits : BUILTIN_SPLITS);
    dbStore.saveSessions(payload.sessions ?? []);
    dbStore.saveCalories(payload.calories ?? []);
    dbStore.saveWeights(payload.weights ?? []);
    dbStore.saveWaterLogs(payload.waterLogs ?? []);
  }, []);

  const desktopNavLinks: Array<{ id: AppTab; label: string }> = [
    { id: 'dashboard', label: t.nav.dashboard },
    { id: 'routines', label: t.nav.routines },
    { id: 'library', label: t.nav.library },
    { id: 'nutrition', label: t.nav.nutrition },
    { id: 'history', label: t.nav.history },
    { id: 'tools', label: t.nav.tools },
  ];

  const mobileBottomTabs: Array<{
    id: AppTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: t.nav.dashboard, icon: Home },
    { id: 'workout', label: t.nav.workout, icon: Dumbbell },
    { id: 'routines', label: t.nav.routines, icon: LayoutList },
    { id: 'nutrition', label: t.nav.nutrition, icon: Flame },
    { id: 'tools', label: t.nav.tools, icon: Wrench },
  ];

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 dark:bg-[#0B0F14] dark:text-slate-100">
      {/* Desktop Top Bar (3-zone contract: Brand — Clean Nav Links — 1 Primary Action) */}
      <header className="hidden border-b border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-[#0B0F14]/95 md:block">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="font-display shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100"
          >
            {t.appName}
          </button>

          {/* Zone 2: Clean single-line text links */}
          <nav className="flex items-center gap-6" aria-label="Primary Navigation">
            {desktopNavLinks.map((link) => {
              const active = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => setActiveTab(link.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap border-b-2 px-1 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-amber-500 text-amber-700 dark:text-amber-400'
                      : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('workout')}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <Activity className="h-4 w-4" />
              {activeDraft ? t.workout.activeSession : t.nav.workout}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Non-Sticky Compact Top Bar (keeps fixed sticky height <= 8% of mobile viewport) */}
      <header className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-[#0B0F14] md:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className="font-display shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100"
        >
          {t.appName}
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('library')}
            className={`inline-flex min-h-[40px] items-center gap-1 rounded-xl px-2.5 text-xs font-semibold whitespace-nowrap ${
              activeTab === 'library'
                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t.nav.library}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`inline-flex min-h-[40px] items-center gap-1 rounded-xl px-2.5 text-xs font-semibold whitespace-nowrap ${
              activeTab === 'history'
                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5" />
            {t.nav.history}
          </button>
        </div>
      </header>

      {/* Offline Status Banner (only shown when network is offline) */}
      {!isOnline && (
        <div
          role="status"
          className="bg-amber-600 px-4 py-1.5 text-center text-xs font-semibold text-white dark:bg-amber-500 dark:text-slate-950"
        >
          {t.common.offlineBanner}
        </div>
      )}

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-5 sm:px-6 md:pb-12">
        {!loaded ? (
          <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500 dark:text-slate-400">
            {t.appName}...
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                settings={settings}
                profile={profile}
                activeSplit={activeSplit}
                allExercises={allExercises}
                sessions={sessions}
                calories={calories}
                waterLogs={waterLogs}
                activeDraft={activeDraft}
                onStartDayWorkout={startDayWorkout}
                onStartFreestyle={startFreestyleWorkout}
                onResumeWorkout={() => setActiveTab('workout')}
                onAddWater={handleAddWater}
                onResetWater={handleResetWater}
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'workout' && (
              <ActiveWorkoutView
                settings={settings}
                profile={profile}
                activeSplit={activeSplit}
                allExercises={allExercises}
                sessions={sessions}
                draft={activeDraft}
                onUpdateDraft={updateDraft}
                onStartDayWorkout={startDayWorkout}
                onStartFreestyle={startFreestyleWorkout}
                onCompleteSession={handleCompleteSession}
                onToggleWakeLockSetting={() =>
                  updateSettings({ wakeLockEnabled: !settings.wakeLockEnabled })
                }
              />
            )}

            {activeTab === 'routines' && (
              <RoutinesView
                language={settings.language}
                splits={splits}
                activeSplitId={settings.activeSplitId}
                allExercises={allExercises}
                onSetActiveSplit={(id) => updateSettings({ activeSplitId: id })}
                onSaveSplit={handleSaveSplit}
                onDeleteSplit={handleDeleteSplit}
                onStartDayWorkout={startDayWorkout}
              />
            )}

            {activeTab === 'library' && (
              <ExerciseLibraryView
                language={settings.language}
                exercises={allExercises}
                onAddCustomExercise={handleAddCustomExercise}
                onDeleteCustomExercise={handleDeleteCustomExercise}
              />
            )}

            {activeTab === 'nutrition' && (
              <NutritionAndWeightView
                language={settings.language}
                unit={settings.unit}
                profile={profile}
                calories={calories}
                weights={weights}
                sessions={sessions}
                onUpdateProfile={updateProfile}
                onAddCalorieEntry={handleAddCalorie}
                onDeleteCalorieEntry={handleDeleteCalorie}
                onAddWeightEntry={handleAddWeight}
                onDeleteWeightEntry={handleDeleteWeight}
              />
            )}

            {activeTab === 'history' && (
              <HistoryScheduleView
                language={settings.language}
                unit={settings.unit}
                activeSplit={activeSplit}
                allExercises={allExercises}
                sessions={sessions}
                onDeleteSession={handleDeleteSession}
              />
            )}

            {activeTab === 'tools' && (
              <ToolsAndSettingsView
                settings={settings}
                onUpdateSettings={updateSettings}
                onExportBackup={handleExportBackup}
                onImportBackup={handleImportBackup}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Bar (Thumb-zone navigation, 64px height = ~7.6% of 844px mobile height) */}
      <nav
        aria-label="Mobile Navigation"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B0F14]/95 md:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {mobileBottomTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  active
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="max-w-full truncate text-[10px] font-semibold tracking-tight">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
