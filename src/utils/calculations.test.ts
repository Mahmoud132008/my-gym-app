import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculate7DayMovingAverage,
  calculateBarbellPlates,
  calculateConsistencyStats,
  calculateEpley1RM,
  calculateMifflinStJeor,
  calculateMuscleRecovery,
  calculateWorkingVolume,
  estimateWorkoutCalories,
  isPersonalRecord,
  kgToUnit,
  unitToKg,
} from './calculations';
import { getSmartSwapAlternatives } from './smartSwap';
import type { Exercise, LoggedSet, WorkoutSession } from '../types';

test('Epley 1RM calculates accurately and handles edge cases', () => {
  assert.equal(calculateEpley1RM(100, 1), 100);
  assert.equal(calculateEpley1RM(100, 10), 133.3);
  assert.equal(calculateEpley1RM(0, 10), 0);
  assert.equal(calculateEpley1RM(80, 0), 0);
});

test('Working volume and PR detection exclude warm-up (W) sets', () => {
  const sets: LoggedSet[] = [
    { id: '1', weight: 60, reps: 10, tag: 'W', completed: true },
    { id: '2', weight: 100, reps: 5, tag: 'N', completed: true },
    { id: '3', weight: 80, reps: 8, tag: 'D', completed: true },
    { id: '4', weight: 120, reps: 5, tag: 'N', completed: false },
  ];
  // 100*5 + 80*8 = 500 + 640 = 1140
  assert.equal(calculateWorkingVolume(sets), 1140);
  assert.equal(isPersonalRecord(sets[0], 50), false); // Warm-up never PR
  assert.equal(isPersonalRecord(sets[1], 110), true); // 100*(1+5/30) = 116.7 > 110
  assert.equal(isPersonalRecord(sets[1], 120), false);
});

test('Unit conversions round cleanly between kg and lbs', () => {
  assert.equal(kgToUnit(100, 'lbs'), 220.5);
  assert.equal(Math.round(unitToKg(220.46, 'lbs')), 100);
});

test('Mifflin-St Jeor calculates BMR, TDEE, and 3 deficit tiers with macros', () => {
  const plan = calculateMifflinStJeor({
    gender: 'male',
    age: 28,
    heightCm: 178,
    weightKg: 80,
    activityLevel: 'moderate',
  });
  // BMR = 10*80 + 6.25*178 - 5*28 + 5 = 800 + 1112.5 - 140 + 5 = 1777.5 -> 1778
  assert.equal(plan.bmr, 1778);
  assert.equal(plan.tdee, Math.round(1778 * 1.55));
  assert.equal(plan.tiers.mild.calories, plan.tdee - 250);
  assert.equal(plan.tiers.moderate.calories, plan.tdee - 500);
  assert.equal(plan.tiers.aggressive.calories, plan.tdee - 750);
  assert.ok(plan.tiers.moderate.proteinGrams >= 140);
});

test('Workout calorie burn scales with duration, intensity, and weight', () => {
  assert.equal(estimateWorkoutCalories(60, 'moderate', 80), 400);
  assert.equal(estimateWorkoutCalories(60, 'high', 80), 520);
  assert.equal(estimateWorkoutCalories(0, 'high', 80), 0);
});

test('7-day moving average smooths daily weight entries chronologically', () => {
  const points = calculate7DayMovingAverage([
    { id: '3', date: '2026-11-03', weightKg: 80.0 },
    { id: '1', date: '2026-11-01', weightKg: 81.0 },
    { id: '2', date: '2026-11-02', weightKg: 80.5 },
  ]);
  assert.equal(points[0].date, '2026-11-01');
  assert.equal(points[0].movingAvg7d, 81.0);
  assert.equal(points[2].movingAvg7d, 80.5);
});

test('Barbell plate calculator computes exact Olympic plates per side', () => {
  // 100kg with 20kg bar -> 40kg per side -> 1x25 + 1x15 = 40kg
  const resKg = calculateBarbellPlates(100, 20, 'kg');
  assert.equal(resKg.weightPerSide, 40);
  assert.equal(resKg.achievableWeight, 100);
  assert.equal(resKg.remainder, 0);
  assert.deepEqual(resKg.platesPerSide, [
    { weight: 25, countPerSide: 1 },
    { weight: 15, countPerSide: 1 },
  ]);

  // Target <= bar weight
  const empty = calculateBarbellPlates(15, 20, 'kg');
  assert.equal(empty.platesPerSide.length, 0);
  assert.equal(empty.achievableWeight, 20);

  // Lbs: 225 lbs with 45 lbs bar -> 90 lbs per side -> 2x45
  const resLbs = calculateBarbellPlates(225, 45, 'lbs');
  assert.deepEqual(resLbs.platesPerSide, [{ weight: 45, countPerSide: 2 }]);
});

test('Muscle recovery classifies 0-24h fatigued, 24-48h recovering, 48h+ recovered', () => {
  const now = Date.UTC(2026, 11, 1, 12, 0, 0);
  const chestEx: Exercise = {
    id: 'bench',
    name: { en: 'Bench', ar: 'بنش', ja: 'ベンチ' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['triceps'],
    equipment: 'barbell',
    pattern: 'push_horizontal',
    cues: { en: ['a', 'b'], ar: ['a', 'b'], ja: ['a', 'b'] },
  };
  const backEx: Exercise = {
    id: 'row',
    name: { en: 'Row', ar: 'تجديف', ja: 'ロウ' },
    primaryMuscle: 'back',
    secondaryMuscles: [],
    equipment: 'barbell',
    pattern: 'pull_horizontal',
    cues: { en: ['a', 'b'], ar: ['a', 'b'], ja: ['a', 'b'] },
  };
  const map = new Map([
    ['bench', chestEx],
    ['row', backEx],
  ]);

  const sessions: WorkoutSession[] = [
    {
      id: 's1',
      splitId: 'ppl',
      dayId: 'push',
      dayName: 'Push',
      date: '2026-12-01',
      startedAt: now - 10 * 3600 * 1000,
      endedAt: now - 9 * 3600 * 1000, // 9h ago -> fatigued
      durationMinutes: 60,
      intensity: 'moderate',
      estimatedCalories: 400,
      totalVolumeKg: 2000,
      prCount: 0,
      exercises: [{ exerciseId: 'bench', sets: [{ id: '1', weight: 80, reps: 8, tag: 'N', completed: true }] }],
    },
    {
      id: 's2',
      splitId: 'ppl',
      dayId: 'pull',
      dayName: 'Pull',
      date: '2026-11-30',
      startedAt: now - 35 * 3600 * 1000,
      endedAt: now - 34 * 3600 * 1000, // 34h ago -> recovering
      durationMinutes: 60,
      intensity: 'moderate',
      estimatedCalories: 400,
      totalVolumeKg: 2000,
      prCount: 0,
      exercises: [{ exerciseId: 'row', sets: [{ id: '1', weight: 70, reps: 10, tag: 'N', completed: true }] }],
    },
  ];

  const rec = calculateMuscleRecovery(sessions, map, now);
  assert.equal(rec.chest.status, 'fatigued');
  assert.equal(rec.back.status, 'recovering');
  assert.equal(rec.quads.status, 'recovered');
});

test('Smart Swap Engine recommends same-muscle alternatives grouped by equipment', () => {
  const pool: Exercise[] = [
    {
      id: 'chest_machine',
      name: { en: 'Chest Press Machine', ar: 'جهاز صدر', ja: 'チェストプレス' },
      primaryMuscle: 'chest',
      secondaryMuscles: ['triceps', 'shoulders'],
      equipment: 'machine',
      pattern: 'push_horizontal',
      cues: { en: ['a', 'b'], ar: ['a', 'b'], ja: ['a', 'b'] },
    },
    {
      id: 'db_bench',
      name: { en: 'Dumbbell Bench Press', ar: 'بنش دمبل', ja: 'ダンベルベンチ' },
      primaryMuscle: 'chest',
      secondaryMuscles: ['triceps', 'shoulders'],
      equipment: 'dumbbell',
      pattern: 'push_horizontal',
      cues: { en: ['a', 'b'], ar: ['a', 'b'], ja: ['a', 'b'] },
    },
    {
      id: 'cable_press',
      name: { en: 'Cable Chest Press', ar: 'ضغط كابل', ja: 'ケーブルプレス' },
      primaryMuscle: 'chest',
      secondaryMuscles: ['triceps'],
      equipment: 'cable',
      pattern: 'push_horizontal',
      cues: { en: ['a', 'b'], ar: ['a', 'b'], ja: ['a', 'b'] },
    },
    {
      id: 'barbell_bench',
      name: { en: 'Barbell Bench Press', ar: 'بنش بار', ja: 'バーベルベンチ' },
      primaryMuscle: 'chest',
      secondaryMuscles: ['triceps', 'shoulders'],
      equipment: 'barbell',
      pattern: 'push_horizontal',
      cues: { en: ['a', 'b'], ar: ['a', 'b'], ja: ['a', 'b'] },
    },
    {
      id: 'squat',
      name: { en: 'Barbell Squat', ar: 'سكوات', ja: 'スクワット' },
      primaryMuscle: 'quads',
      secondaryMuscles: ['glutes'],
      equipment: 'barbell',
      pattern: 'squat',
      cues: { en: ['a', 'b'], ar: ['a', 'b'], ja: ['a', 'b'] },
    },
  ];

  const swap = getSmartSwapAlternatives(pool[0], pool, 5);
  assert.equal(swap.topRecommendations.length, 3);
  assert.ok(swap.topRecommendations.every((e) => e.primaryMuscle === 'chest'));
  assert.ok(swap.topRecommendations.every((e) => e.id !== 'chest_machine'));
  assert.equal(swap.groupedByEquipment.length, 3);
});

test('Consistency stats compute streak while respecting rest days', () => {
  const schedule: Record<number, string | null> = {
    0: null, // Sun rest
    1: 'push',
    2: 'pull',
    3: null, // Wed rest
    4: 'legs',
    5: 'push',
    6: null,
  };
  const today = new Date(2026, 11, 1); // Tuesday Dec 1, 2026
  const sessions: WorkoutSession[] = [
    {
      id: '1',
      splitId: 'ppl',
      dayId: 'pull',
      dayName: 'Pull',
      date: '2026-12-01', // Tue
      startedAt: 1,
      endedAt: 2,
      durationMinutes: 45,
      intensity: 'moderate',
      estimatedCalories: 300,
      totalVolumeKg: 1500,
      prCount: 0,
      exercises: [],
    },
    {
      id: '2',
      splitId: 'ppl',
      dayId: 'push',
      dayName: 'Push',
      date: '2026-11-30', // Mon
      startedAt: 1,
      endedAt: 2,
      durationMinutes: 45,
      intensity: 'moderate',
      estimatedCalories: 300,
      totalVolumeKg: 1500,
      prCount: 0,
      exercises: [],
    },
  ];
  const stats = calculateConsistencyStats(sessions, schedule, today);
  assert.equal(stats.currentStreak, 2);
  assert.equal(stats.monthlyCompleted, 1);
  assert.equal(stats.monthlyCompletionPct, 100);
});
