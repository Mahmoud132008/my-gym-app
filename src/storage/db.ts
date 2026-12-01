import type {
  ActiveWorkoutDraft,
  AppSettings,
  BodyWeightEntry,
  CalorieLogEntry,
  Exercise,
  FullBackupPayload,
  SplitRoutine,
  UserProfile,
  WaterLogEntry,
  WorkoutSession,
} from '../types';
import { BUILTIN_SPLITS, createSeedData, DEFAULT_USER_PROFILE } from '../data/splits';

const DB_NAME = 'ironlite_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';
const SETTINGS_KEY = 'ironlite_settings';

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'en',
  theme: 'dark',
  unit: 'kg',
  ultraLite: false,
  wakeLockEnabled: true,
  defaultRestSeconds: 90,
  activeSplitId: 'split_ppl',
  soundEnabled: true,
};

export function loadSettingsSync(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettingsSync(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbGet<T>(key: string): Promise<T | undefined> {
  try {
    const db = await openDatabase();
    return await new Promise<T | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result as T | undefined);
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(`ironlite_fallback_${key}`);
      return raw ? (JSON.parse(raw) as T) : undefined;
    } catch {
      return undefined;
    }
  }
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    try {
      localStorage.setItem(`ironlite_fallback_${key}`, JSON.stringify(value));
    } catch {
      // Ignore quota errors
    }
  }
}

export interface PersistedAppState {
  profile: UserProfile;
  customExercises: Exercise[];
  splits: SplitRoutine[];
  sessions: WorkoutSession[];
  calories: CalorieLogEntry[];
  weights: BodyWeightEntry[];
  waterLogs: WaterLogEntry[];
  activeDraft: ActiveWorkoutDraft | null;
}

export async function loadAppState(): Promise<PersistedAppState> {
  const initialized = await idbGet<boolean>('initialized');

  if (!initialized) {
    const seed = createSeedData();
    const initial: PersistedAppState = {
      profile: DEFAULT_USER_PROFILE,
      customExercises: [],
      splits: BUILTIN_SPLITS,
      sessions: seed.sessions,
      calories: seed.calories,
      weights: seed.weights,
      waterLogs: seed.waterLogs,
      activeDraft: null,
    };
    await Promise.all([
      idbSet('initialized', true),
      idbSet('profile', initial.profile),
      idbSet('customExercises', initial.customExercises),
      idbSet('splits', initial.splits),
      idbSet('sessions', initial.sessions),
      idbSet('calories', initial.calories),
      idbSet('weights', initial.weights),
      idbSet('waterLogs', initial.waterLogs),
      idbSet('activeDraft', null),
    ]);
    return initial;
  }

  const [profile, customExercises, splits, sessions, calories, weights, waterLogs, activeDraft] =
    await Promise.all([
      idbGet<UserProfile>('profile'),
      idbGet<Exercise[]>('customExercises'),
      idbGet<SplitRoutine[]>('splits'),
      idbGet<WorkoutSession[]>('sessions'),
      idbGet<CalorieLogEntry[]>('calories'),
      idbGet<BodyWeightEntry[]>('weights'),
      idbGet<WaterLogEntry[]>('waterLogs'),
      idbGet<ActiveWorkoutDraft | null>('activeDraft'),
    ]);

  return {
    profile: profile ?? DEFAULT_USER_PROFILE,
    customExercises: customExercises ?? [],
    splits: splits && splits.length > 0 ? splits : BUILTIN_SPLITS,
    sessions: sessions ?? [],
    calories: calories ?? [],
    weights: weights ?? [],
    waterLogs: waterLogs ?? [],
    activeDraft: activeDraft ?? null,
  };
}

export const dbStore = {
  saveProfile: (v: UserProfile) => idbSet('profile', v),
  saveCustomExercises: (v: Exercise[]) => idbSet('customExercises', v),
  saveSplits: (v: SplitRoutine[]) => idbSet('splits', v),
  saveSessions: (v: WorkoutSession[]) => idbSet('sessions', v),
  saveCalories: (v: CalorieLogEntry[]) => idbSet('calories', v),
  saveWeights: (v: BodyWeightEntry[]) => idbSet('weights', v),
  saveWaterLogs: (v: WaterLogEntry[]) => idbSet('waterLogs', v),
  saveActiveDraft: (v: ActiveWorkoutDraft | null) => idbSet('activeDraft', v),
};

export function validateBackupPayload(data: unknown): data is FullBackupPayload {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  return (
    typeof obj.version === 'number' &&
    typeof obj.settings === 'object' &&
    typeof obj.profile === 'object' &&
    Array.isArray(obj.splits) &&
    Array.isArray(obj.sessions) &&
    Array.isArray(obj.calories) &&
    Array.isArray(obj.weights)
  );
}

/**
 * Compress an uploaded image file to a small <=360px JPEG Data URL so low-storage devices stay fast.
 */
export function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxDim = 360;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Gentle Web Audio chime + vibration for Rest Timer completion (zero external audio files).
 */
export function triggerTimerCue(soundEnabled: boolean): void {
  if (!soundEnabled) return;
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([120, 80, 120]);
    }
  } catch {
    // Ignore vibration unsupported
  }
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Ignore audio context block
  }
}
