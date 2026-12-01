import React, { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language: Language;
  variant?: 'compact' | 'full';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language,
  variant = 'full',
}) => {
  const t = TRANSLATIONS[language];
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'compact') return null;
    return (
      <p className="text-sm text-emerald-700 dark:text-emerald-400">
        {t.tools.pwaInstalled}
      </p>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          install();
        }}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 whitespace-nowrap"
      >
        <Download className="h-4 w-4" />
        {t.common.installApp}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 whitespace-nowrap"
        >
          <Smartphone className="h-4 w-4" />
          {t.common.installIOS}
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#141A22]">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t.common.iosGuideTitle}
              </h3>
              <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <p>{t.common.iosGuideStep1}</p>
                <p>{t.common.iosGuideStep2}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 min-h-[44px] w-full rounded-xl bg-amber-600 py-2 text-sm font-semibold text-white dark:bg-amber-500 dark:text-slate-950"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (variant === 'compact') return null;

  return (
    <p className="text-xs text-slate-500 dark:text-slate-400">
      {t.common.offlineBanner}
    </p>
  );
};
