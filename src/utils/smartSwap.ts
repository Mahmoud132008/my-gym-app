import type { EquipmentType, Exercise } from '../types';

export interface SmartSwapGroup {
  equipment: EquipmentType;
  exercises: Exercise[];
}

export interface SmartSwapResult {
  topRecommendations: Exercise[];
  groupedByEquipment: SmartSwapGroup[];
}

/**
 * Smart Exercise Swap Engine:
 * Finds the top 5 best biomechanical alternatives targeting the exact same primary muscle group.
 * Scores candidates higher if they share the exact movement pattern AND offer alternative equipment
 * (e.g., if a Machine is busy, immediately surfaces Dumbbell / Cable / Barbell alternatives).
 */
export function getSmartSwapAlternatives(
  currentExercise: Exercise,
  allExercises: Exercise[],
  limit = 5
): SmartSwapResult {
  const candidates = allExercises.filter(
    (ex) => ex.id !== currentExercise.id && ex.primaryMuscle === currentExercise.primaryMuscle
  );

  const scored = candidates.map((ex) => {
    let score = 0;
    // Exact movement pattern match (highest biomechanical similarity)
    if (ex.pattern === currentExercise.pattern) score += 50;
    // Prefer alternative equipment so occupied equipment is immediately solved
    if (ex.equipment !== currentExercise.equipment) score += 20;
    // Shared secondary muscle overlap
    const overlap = ex.secondaryMuscles.filter((m) =>
      currentExercise.secondaryMuscles.includes(m)
    ).length;
    score += overlap * 5;
    return { ex, score };
  });

  scored.sort((a, b) => b.score - a.score || a.ex.name.en.localeCompare(b.ex.name.en));

  // Ensure equipment diversity in top recommendations while respecting biomechanical score
  const top: Exercise[] = [];
  const seenEquipment = new Set<EquipmentType>();

  // First pass: pick best match for each distinct equipment type (starting with different equipment)
  for (const item of scored) {
    if (top.length >= limit) break;
    if (!seenEquipment.has(item.ex.equipment)) {
      top.push(item.ex);
      seenEquipment.add(item.ex.equipment);
    }
  }
  // Second pass: fill remaining slots up to limit with highest-scoring remaining alternatives
  for (const item of scored) {
    if (top.length >= limit) break;
    if (!top.some((t) => t.id === item.ex.id)) {
      top.push(item.ex);
    }
  }

  // Group by equipment for clean UI display
  const groupMap = new Map<EquipmentType, Exercise[]>();
  for (const ex of top) {
    const list = groupMap.get(ex.equipment) ?? [];
    list.push(ex);
    groupMap.set(ex.equipment, list);
  }

  const groupedByEquipment: SmartSwapGroup[] = Array.from(groupMap.entries()).map(
    ([equipment, exercises]) => ({
      equipment,
      exercises,
    })
  );

  return {
    topRecommendations: top,
    groupedByEquipment,
  };
}
