import React from 'react';

interface ProgressRingSvgProps {
  progress: number; // 0 to 1
  size?: number;
  strokeWidth?: number;
  accentClass?: string;
  centerLabel: string;
  centerSublabel?: string;
}

export const ProgressRingSvg: React.FC<ProgressRingSvgProps> = ({
  progress,
  size = 112,
  strokeWidth = 9,
  accentClass = 'stroke-amber-500',
  centerLabel,
  centerSublabel,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped);

  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-slate-200 dark:stroke-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${accentClass} transition-[stroke-dashoffset] duration-300 ease-out`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
        <span className="font-mono-num text-lg font-bold leading-tight text-slate-900 dark:text-slate-100">
          {centerLabel}
        </span>
        {centerSublabel && (
          <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {centerSublabel}
          </span>
        )}
      </div>
    </div>
  );
};
