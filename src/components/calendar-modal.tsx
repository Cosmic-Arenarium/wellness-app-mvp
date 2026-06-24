/**
 * Lightweight month-grid calendar in a modal. No external dependency.
 * Defaults to the selected day's month, lets you page back through months,
 * disables future days, and offers a "Today" jump.
 */

import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useSelectedDate } from '@/lib/date-context';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function CalendarModal({ visible, onClose }: Props) {
  const theme = useTheme();
  const { selectedDate, setSelectedDate, goToToday } = useSelectedDate();
  const [viewMonth, setViewMonth] = useState(
    () => new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
  );

  // Re-center on the selected day's month each time the modal opens.
  useEffect(() => {
    if (visible) {
      setViewMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
    }
  }, [visible, selectedDate]);

  const today = startOfDay(new Date());
  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const leadingBlanks = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < leadingBlanks; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  // Don't let the user page into months entirely in the future.
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();

  const changeMonth = (delta: number) => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  const pick = (date: Date) => {
    setSelectedDate(date);
    onClose();
  };

  const monthLabel = viewMonth.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable onPress={() => {}}>
          <ThemedView type="backgroundElement" style={styles.card}>
            {/* Month navigation */}
            <View style={styles.monthRow}>
              <Pressable onPress={() => changeMonth(-1)} hitSlop={10} style={styles.monthArrow}>
                <ThemedText type="subtitle">‹</ThemedText>
              </Pressable>
              <ThemedText type="smallBold">{monthLabel}</ThemedText>
              <Pressable
                onPress={() => !isCurrentMonth && changeMonth(1)}
                disabled={isCurrentMonth}
                hitSlop={10}
                style={[styles.monthArrow, isCurrentMonth && styles.disabled]}>
                <ThemedText type="subtitle">›</ThemedText>
              </Pressable>
            </View>

            {/* Weekday headings */}
            <View style={styles.weekRow}>
              {WEEKDAYS.map((w) => (
                <View key={w} style={styles.cell}>
                  <ThemedText type="small" themeColor="textSecondary">
                    {w[0]}
                  </ThemedText>
                </View>
              ))}
            </View>

            {/* Day grid */}
            <View style={styles.grid}>
              {cells.map((date, i) => {
                if (!date) {
                  return <View key={`blank-${i}`} style={styles.cell} />;
                }
                const future = date > today;
                const selected = isSameDay(date, selectedDate);
                const isToday = isSameDay(date, today);
                return (
                  <Pressable
                    key={date.toISOString()}
                    style={styles.cell}
                    disabled={future}
                    onPress={() => pick(date)}>
                    <View
                      style={[
                        styles.dayPill,
                        selected && { backgroundColor: theme.text },
                        !selected && isToday && { borderColor: theme.text, borderWidth: 1 },
                      ]}>
                      <ThemedText
                        type="small"
                        style={[
                          selected && { color: theme.background },
                          future && styles.futureText,
                        ]}>
                        {date.getDate()}
                      </ThemedText>
                    </View>
                  </Pressable>
                );
              })}
            </View>

            {/* Footer actions */}
            <View style={styles.footer}>
              <Pressable
                onPress={() => {
                  goToToday();
                  onClose();
                }}>
                <ThemedText type="smallBold" themeColor="textSecondary">
                  Today
                </ThemedText>
              </Pressable>
              <Pressable onPress={onClose}>
                <ThemedText type="smallBold">Close</ThemedText>
              </Pressable>
            </View>
          </ThemedView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const CELL = `${100 / 7}%`;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.four,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: Spacing.four,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.two,
  },
  monthArrow: {
    paddingHorizontal: Spacing.three,
  },
  weekRow: {
    flexDirection: 'row',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: CELL,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayPill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  futureText: {
    opacity: 0.25,
  },
  disabled: {
    opacity: 0.25,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Spacing.two,
    paddingHorizontal: Spacing.two,
  },
});
