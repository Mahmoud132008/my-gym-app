import React from 'react';
import type { WeightUnit } from '../../types';
import type { PlateBreakdown } from '../../utils/calculations';

interface BarbellVisualSvgProps {
  platesPerSide: PlateBreakdown[];
  unit: WeightUnit;
}

function getPlateStyle(weight: number, unit: WeightUnit): { h: number; w: number; fill: string; text: string } {
  if (unit === 'kg') {
    if (weight >= 25) return { h: 76, w: 16, fill: '#DC2626', text: '#FFFFFF' };
    if (weight >= 20) return { h: 72, w: 15, fill: '#2563EB', text: '#FFFFFF' };
    if (weight >= 15) return { h: 64, w: 14, fill: '#EAB308', text: '#0B0F14' };
    if (weight >= 10) return { h: 56, w: 13, fill: '#16A34A', text: '#FFFFFF' };
    if (weight >= 5) return { h: 46, w: 12, fill: '#E2E8F0', text: '#0B0F14' };
    if (weight >= 2.5) return { h: 38, w: 10, fill: '#475569', text: '#FFFFFF' };
    return { h: 32, w: 9, fill: '#94A3B8', text: '#0B0F14' };
  }
  if (weight >= 45) return { h: 74, w: 15, fill: '#2563EB', text: '#FFFFFF' };
  if (weight >= 35) return { h: 66, w: 14, fill: '#EAB308', text: '#0B0F14' };
  if (weight >= 25) return { h: 58, w: 13, fill: '#16A34A', text: '#FFFFFF' };
  if (weight >= 10) return { h: 46, w: 12, fill: '#E2E8F0', text: '#0B0F14' };
  if (weight >= 5) return { h: 38, w: 10, fill: '#475569', text: '#FFFFFF' };
  return { h: 32, w: 9, fill: '#94A3B8', text: '#0B0F14' };
}

export const BarbellVisualSvg: React.FC<BarbellVisualSvgProps> = ({ platesPerSide, unit }) => {
  const flatPlates: number[] = [];
  for (const item of platesPerSide) {
    for (let i = 0; i < Math.min(item.countPerSide, 8); i++) {
      flatPlates.push(item.weight);
    }
  }

  const centerY = 54;
  const sleeveStartRight = 252;
  const sleeveStartLeft = 148;

  let offsetR = sleeveStartRight;
  let offsetL = sleeveStartLeft;

  const rightElements = flatPlates.map((w, idx) => {
    const s = getPlateStyle(w, unit);
    const x = offsetR;
    offsetR += s.w + 2;
    return { x, y: centerY - s.h / 2, ...s, weight: w, key: `r_${idx}` };
  });

  const leftElements = flatPlates.map((w, idx) => {
    const s = getPlateStyle(w, unit);
    offsetL -= s.w + 2;
    return { x: offsetL, y: centerY - s.h / 2, ...s, weight: w, key: `l_${idx}` };
  });

  return (
    <div className="w-full overflow-hidden rounded-xl bg-slate-100 p-3 dark:bg-[#0F141B]" dir="ltr">
      <svg viewBox="0 0 400 108" className="h-28 w-full" role="img" aria-label="Barbell plate layout">
        {/* Bar shaft */}
        <rect x="24" y={centerY - 4} width="352" height="8" rx="4" className="fill-slate-400 dark:fill-slate-500" />
        {/* Center knurl marks */}
        <rect x="172" y={centerY - 4} width="56" height="8" className="fill-slate-500/60 dark:fill-slate-400/50" />
        {/* Collars */}
        <rect x={sleeveStartLeft - 4} y={centerY - 12} width="8" height="24" rx="2" className="fill-slate-600 dark:fill-slate-300" />
        <rect x={sleeveStartRight - 4} y={centerY - 12} width="8" height="24" rx="2" className="fill-slate-600 dark:fill-slate-300" />

        {/* Left plates */}
        {leftElements.map((p) => (
          <rect
            key={p.key}
            x={Math.max(20, p.x)}
            y={p.y}
            width={p.w}
            height={p.h}
            rx="3"
            fill={p.fill}
            stroke="#0B0F14"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        ))}
        {/* Right plates */}
        {rightElements.map((p) => (
          <rect
            key={p.key}
            x={Math.min(370, p.x)}
            y={p.y}
            width={p.w}
            height={p.h}
            rx="3"
            fill={p.fill}
            stroke="#0B0F14"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
};
