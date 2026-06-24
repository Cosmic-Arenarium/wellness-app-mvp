/**
 * Tiny persistence layer over AsyncStorage.
 *
 * Data is namespaced by type + day key, e.g. "calories:2026-06-24", so every
 * day's list is independent. Each screen loads when the selected day changes
 * and saves on every edit.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

export type DayDataType = 'calories' | 'workouts';

function storageKey(type: DayDataType, dateKey: string): string {
  return `${type}:${dateKey}`;
}

export async function loadDay<T>(type: DayDataType, dateKey: string): Promise<T[]> {
  try {
    const raw = await AsyncStorage.getItem(storageKey(type, dateKey));
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

export async function saveDay<T>(type: DayDataType, dateKey: string, data: T[]): Promise<void> {
  try {
    await AsyncStorage.setItem(storageKey(type, dateKey), JSON.stringify(data));
  } catch {
    // Best-effort for an MVP; ignore write failures.
  }
}

/** Collision-resistant id without pulling in a uuid dependency. */
export function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
