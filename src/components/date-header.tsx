/**
 * Shared day selector shown at the top of both tabs:
 *   ‹   Tue, Jun 23   ›        (tap the date to open the calendar)
 * The right arrow is disabled when the selected day is today (no future).
 */

import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { CalendarModal } from '@/components/calendar-modal';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useSelectedDate } from '@/lib/date-context';

function isToday(date: Date): boolean {
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

function formatDate(date: Date): string {
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function DateHeader() {
  const theme = useTheme();
  const { selectedDate, shiftDays } = useSelectedDate();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const today = isToday(selectedDate);

  return (
    <View style={[styles.container, { borderBottomColor: theme.backgroundElement }]}>
      <Pressable onPress={() => shiftDays(-1)} hitSlop={10} style={styles.arrow}>
        <ThemedText type="subtitle">‹</ThemedText>
      </Pressable>

      <Pressable onPress={() => setCalendarOpen(true)} style={styles.dateButton} hitSlop={6}>
        <ThemedText type="smallBold">{today ? 'Today' : formatDate(selectedDate)}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {today ? formatDate(selectedDate) : 'tap to change'}
        </ThemedText>
      </Pressable>

      <Pressable
        onPress={() => !today && shiftDays(1)}
        disabled={today}
        hitSlop={10}
        style={[styles.arrow, today && styles.disabled]}>
        <ThemedText type="subtitle">›</ThemedText>
      </Pressable>

      <CalendarModal visible={calendarOpen} onClose={() => setCalendarOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  arrow: {
    paddingHorizontal: Spacing.three,
  },
  dateButton: {
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.25,
  },
});
