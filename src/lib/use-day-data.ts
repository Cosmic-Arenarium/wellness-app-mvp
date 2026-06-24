/**
 * Loads a list for the currently selected day and persists it on every change.
 * Guards against (a) saving the empty initial state before the load resolves,
 * and (b) writing one day's data under another day's key while switching dates.
 */

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';

import { useSelectedDate } from '@/lib/date-context';
import { loadDay, saveDay, type DayDataType } from '@/lib/storage';

export function useDayData<T>(type: DayDataType): [T[], Dispatch<SetStateAction<T[]>>] {
  const { dateKey } = useSelectedDate();
  const [items, setItems] = useState<T[]>([]);
  const loadedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    let active = true;
    loadedKeyRef.current = null;
    loadDay<T>(type, dateKey).then((data) => {
      if (!active) return;
      setItems(data);
      loadedKeyRef.current = dateKey;
    });
    return () => {
      active = false;
    };
  }, [type, dateKey]);

  useEffect(() => {
    // Only persist once this day's data has actually loaded.
    if (loadedKeyRef.current !== dateKey) return;
    saveDay(type, dateKey, items);
  }, [items, type, dateKey]);

  return [items, setItems];
}
