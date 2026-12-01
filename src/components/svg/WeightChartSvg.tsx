import React from 'react';
import type { WeightUnit } from '../../types';
import { kgToUnit, type WeightTrendPoint } from '../../utils/calculations';

interface WeightChartSvgProps {
  points: WeightTrendPoint[];
  unit: WeightUnit;
  rawLabel: string;
  avgLabel: string;
  emptyLabel: string;
}

export const WeightChartSvg: React.FC<WeightChartSvgProps> = ({
  points,
  unit,
  rawLabel,
  avgLabel,
  emptyLabel,
}) => {
  if (points.length === 0) {
    return (
      <div className="flex h-44 items-center justify-center rounded-xl border border-dashed border-slate-300 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        {emptyLabel}
      </div>
    );
  }

  const W = 520;
  const H = 190;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const converted = points.map((p) => ({
    date: p.date,
    raw: kgToUnit(p.weightKg, unit),
    avg: kgToUnit(p.movingAvg7d, unit),
  }));

  const allVals = converted.flatMap((d) => [d.raw, d.avg]);
  const minVal = Math.min(...allVals);
  const maxVal = Math.max(...allVals);
  const span = Math.max(1, maxVal - minVal);
  const yMin = minVal - span * 0.15;
  const yMax = maxVal + span * 0.15;

  const toX = (i: number) =>
    converted.length === 1 ? padL + plotW / 2 : padL + (i / (converted.length - 1)) * plotW;
  const toY = (v: number) => padT + ((yMax - v) / (yMax - yMin)) * plotH;

  const rawPath = converted
    .map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(d.raw).toFixed(1)}`)
    .join(' ');
  const avgPath = converted
    .map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(d.avg).toFixed(1)}`)
    .join(' ');

  const yTicks = [yMin, (yMin + yMax) / 2, yMax];

  return (
    <div className="space-y-2" dir="ltr">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-48 w-full overflow-visible"
        role="img"
        aria-label={`${rawLabel} / ${avgLabel}`}
      >
        {/* Horizontal grid lines */}
        {yTicks.map((tick, idx) => {
          const y = toY(tick);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                strokeDasharray="3 3"
                className="stroke-slate-200 dark:stroke-slate-800"
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                {tick.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Raw daily line */}
        <path
          d={rawPath}
          fill="none"
          strokeWidth="2"
          className="stroke-slate-400 dark:stroke-slate-500"
        />

        {/* 7-day moving average line */}
        <path
          d={avgPath}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-amber-500"
        />

        {/* Raw data dots */}
        {converted.map((d, i) => (
          <circle
            key={d.date}
            cx={toX(i)}
            cy={toY(d.raw)}
            r="3.2"
            className="fill-slate-700 stroke-white stroke-[1.5] dark:fill-slate-200 dark:stroke-[#141A22]"
          />
        ))}

        {/* X-axis start / middle / end dates */}
        {[0, Math.floor((converted.length - 1) / 2), converted.length - 1]
          .filter((idx, i, arr) => arr.indexOf(idx) === i)
          .map((idx) => (
            <text
              key={idx}
              x={toX(idx)}
              y={H - 6}
              textAnchor="middle"
              className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
            >
              {converted[idx].date.slice(5)}
            </text>
          ))}
      </svg>

      <div className="flex items-center justify-end gap-4 text-xs text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 bg-slate-400 dark:bg-slate-500" />
          {rawLabel} ({unit})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-1 w-4 rounded-full bg-amber-500" />
          {avgLabel}
        </span>
      </div>
    </div>
  );
};
