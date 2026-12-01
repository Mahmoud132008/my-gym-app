import React, { useMemo, useRef, useState } from 'react';
import { Download, Moon, Sun, Upload } from 'lucide-react';
import type { AppSettings, FullBackupPayload, Language, WeightUnit } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { calculateBarbellPlates } from '../utils/calculations';
import { validateBackupPayload } from '../storage/db';
import { BarbellVisualSvg } from './svg/BarbellVisualSvg';
import { PWAInstallButton } from './PWAInstallButton';

interface ToolsAndSettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onExportBackup: () => FullBackupPayload;
  onImportBackup: (payload: FullBackupPayload) => void;
}

export const ToolsAndSettingsView: React.FC<ToolsAndSettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onExportBackup,
  onImportBackup,
}) => {
  const { language, unit } = settings;
  const t = TRANSLATIONS[language];

  // Barbell Plate Calculator state
  const [targetWeight, setTargetWeight] = useState(unit === 'kg' ? '100' : '225');
  const [barWeight, setBarWeight] = useState(unit === 'kg' ? '20' : '45');

  // Backup status message
  const [backupMsg, setBackupMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const plateResult = useMemo(() => {
    const tgt = parseFloat(targetWeight) || 0;
    const bar = parseFloat(barWeight) || (unit === 'kg' ? 20 : 45);
    return calculateBarbellPlates(tgt, bar, unit);
  }, [targetWeight, barWeight, unit]);

  const handleUnitChange = (nextUnit: WeightUnit) => {
    onUpdateSettings({ unit: nextUnit });
    setBarWeight(nextUnit === 'kg' ? '20' : '45');
    setTargetWeight(nextUnit === 'kg' ? '100' : '225');
  };

  const handleExport = () => {
    const payload = onExportBackup();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ironlite-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg({ type: 'ok', text: t.tools.exportSuccess });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!validateBackupPayload(parsed)) {
        setBackupMsg({ type: 'err', text: t.tools.importError });
        return;
      }
      onImportBackup(parsed);
      setBackupMsg({ type: 'ok', text: t.tools.importSuccess });
    } catch {
      setBackupMsg({ type: 'err', text: t.tools.importError });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="animate-tab-in space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t.tools.title}</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Barbell Plate Calculator */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22] lg:col-span-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {t.tools.plateCalcTitle}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="plate-target" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.tools.targetWeight} ({unit})
              </label>
              <input
                id="plate-target"
                type="number"
                step={unit === 'kg' ? 2.5 : 5}
                min={0}
                value={targetWeight}
                onChange={(e) => setTargetWeight(e.target.value)}
                className="font-mono-num mt-1 min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-base font-bold dark:border-slate-700 dark:bg-[#0F141B]"
              />
            </div>

            <div>
              <label htmlFor="plate-bar" className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.tools.barWeight} ({unit})
              </label>
              <input
                id="plate-bar"
                type="number"
                step={2.5}
                min={0}
                value={barWeight}
                onChange={(e) => setBarWeight(e.target.value)}
                className="font-mono-num mt-1 min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-base font-bold dark:border-slate-700 dark:bg-[#0F141B]"
              />
            </div>
          </div>

          {/* Quick Weight Presets */}
          <div className="flex flex-wrap gap-1.5">
            {(unit === 'kg' ? [60, 80, 100, 120, 140] : [135, 185, 225, 275, 315]).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setTargetWeight(String(w))}
                className="font-mono-num min-h-[38px] rounded-lg bg-slate-100 px-3 text-xs font-semibold text-slate-700 hover:bg-amber-500/15 hover:text-amber-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-amber-400"
              >
                {w} {unit}
              </button>
            ))}
          </div>

          <BarbellVisualSvg platesPerSide={plateResult.platesPerSide} unit={unit} />

          <div className="space-y-2 rounded-xl bg-slate-50 p-3.5 dark:bg-[#0F141B]">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{t.tools.perSide}</span>
              <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                {plateResult.weightPerSide} {unit}
              </span>
            </div>

            {plateResult.platesPerSide.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.tools.emptyBar}</p>
            ) : (
              <div className="flex flex-wrap gap-3 pt-1">
                {plateResult.platesPerSide.map((p) => (
                  <div
                    key={p.weight}
                    className="font-mono-num text-sm font-bold text-slate-900 dark:text-slate-100"
                  >
                    {p.countPerSide} × {p.weight}
                    {unit}
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-xs dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">{t.tools.achievable}</span>
              <span className="font-mono-num font-bold text-amber-700 dark:text-amber-400">
                {plateResult.achievableWeight} {unit}
              </span>
            </div>

            {plateResult.remainder > 0 && (
              <p className="font-mono-num text-xs text-amber-600 dark:text-amber-400">
                {t.tools.remainderNote}: {plateResult.remainder} {unit}
              </p>
            )}
          </div>
        </section>

        {/* Right: App Settings, PWA Install & 1-Click Backup */}
        <div className="space-y-5 lg:col-span-6">
          <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t.tools.settingsTitle}
            </h2>

            {/* Language Selector */}
            <div>
              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.tools.language}
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(
                  [
                    { code: 'en', label: 'English' },
                    { code: 'ar', label: 'العربية' },
                    { code: 'ja', label: '日本語' },
                  ] as Array<{ code: Language; label: string }>
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onUpdateSettings({ language: item.code })}
                    className={`min-h-[44px] rounded-xl border text-sm font-semibold ${
                      settings.language === item.code
                        ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#0F141B] dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme & Weight Unit */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.tools.theme}
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-[#0F141B]">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ theme: 'dark' })}
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold ${
                      settings.theme === 'dark'
                        ? 'bg-slate-800 text-amber-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    {t.tools.dark}
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ theme: 'light' })}
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold ${
                      settings.theme === 'light'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    {t.tools.light}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.tools.weightUnit}
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-[#0F141B]">
                  {(['kg', 'lbs'] as WeightUnit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => handleUnitChange(u)}
                      className={`min-h-[40px] rounded-lg font-mono-num text-xs font-bold uppercase ${
                        settings.unit === u
                          ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-amber-400'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Performance & Gym Toggles */}
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              <div className="flex items-center justify-between gap-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t.tools.ultraLite}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.tools.ultraLiteDesc}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.ultraLite}
                  aria-label={t.tools.ultraLite}
                  onClick={() => onUpdateSettings({ ultraLite: !settings.ultraLite })}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                    settings.ultraLite ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${
                      settings.ultraLite ? 'translate-x-6 rtl:-translate-x-6' : 'translate-x-1 rtl:-translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t.tools.wakeLock}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.tools.wakeLockDesc}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.wakeLockEnabled}
                  aria-label={t.tools.wakeLock}
                  onClick={() => onUpdateSettings({ wakeLockEnabled: !settings.wakeLockEnabled })}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                    settings.wakeLockEnabled ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${
                      settings.wakeLockEnabled
                        ? 'translate-x-6 rtl:-translate-x-6'
                        : 'translate-x-1 rtl:-translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <label htmlFor="default-rest-select" className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.tools.defaultRest}
                </label>
                <select
                  id="default-rest-select"
                  value={settings.defaultRestSeconds}
                  onChange={(e) =>
                    onUpdateSettings({ defaultRestSeconds: parseInt(e.target.value, 10) || 90 })
                  }
                  className="font-mono-num min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-bold dark:border-slate-700 dark:bg-[#0F141B]"
                >
                  {[30, 45, 60, 75, 90, 120, 150, 180].map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}s
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.tools.timerSound}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.soundEnabled}
                  aria-label={t.tools.timerSound}
                  onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                    settings.soundEnabled ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${
                      settings.soundEnabled
                        ? 'translate-x-6 rtl:-translate-x-6'
                        : 'translate-x-1 rtl:-translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* PWA Install & 1-Click Backup */}
          <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t.tools.pwaSectionTitle}
              </h2>
              <div className="mt-2">
                <PWAInstallButton language={language} />
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t.tools.backupTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.tools.backupDesc}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 text-xs font-bold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 whitespace-nowrap"
                >
                  <Download className="h-4 w-4" />
                  {t.tools.exportJson}
                </button>

                <label className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap">
                  <Upload className="h-4 w-4" />
                  {t.tools.importJson}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                </label>
              </div>

              {backupMsg && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    backupMsg.type === 'ok'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {backupMsg.text}
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
