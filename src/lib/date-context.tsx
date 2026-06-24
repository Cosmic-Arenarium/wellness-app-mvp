/**
 * Shared selected-day state. Lives at the root layout so both tabs (Calories
 * and Fitness) always read/write the same day — changing the date on one tab
 * is reflected on the other.
 */

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Local-time YYYY-MM-DD key (not UTC, so "today" matches the device clock). */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface DateContextValue {
  selectedDate: Date;
  dateKey: string;
  setSelectedDate: (date: Date) => void;
  goToToday: () => void;
  shiftDays: (delta: number) => void;
}

const DateContext = createContext<DateContextValue | null>(null);

export function DateProvider({ children }: { children: ReactNode }) {
  const [selectedDate, setDate] = useState(() => startOfDay(new Date()));

  const value = useMemo<DateContextValue>(
    () => ({
      selectedDate,
      dateKey: toDateKey(selectedDate),
      setSelectedDate: (date: Date) => setDate(startOfDay(date)),
      goToToday: () => setDate(startOfDay(new Date())),
      shiftDays: (delta: number) =>
        setDate((prev) => {
          const next = new Date(prev);
          next.setDate(next.getDate() + delta);
          return next;
        }),
    }),
    [selectedDate]
  );

  return <DateContext.Provider value={value}>{children}</DateContext.Provider>;
}

export function useSelectedDate(): DateContextValue {
  const ctx = useContext(DateContext);
  if (!ctx) {
    throw new Error('useSelectedDate must be used within a DateProvider');
  }
  return ctx;
}
