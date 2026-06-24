/** Calories tab — a per-day list of food items with a running total. */

import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CalorieRow } from '@/components/calorie-row';
import { DateHeader } from '@/components/date-header';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { makeId } from '@/lib/storage';
import { useDayData } from '@/lib/use-day-data';
import type { CalorieEntry } from '@/lib/types';

export default function CaloriesScreen() {
  const theme = useTheme();
  const [entries, setEntries] = useDayData<CalorieEntry>('calories');

  const total = useMemo(
    () => entries.reduce((sum, e) => sum + (Number(e.calories) || 0), 0),
    [entries]
  );

  const addEntry = () =>
    setEntries((prev) => [...prev, { id: makeId(), name: '', calories: '' }]);

  const updateEntry = (id: string, patch: Partial<CalorieEntry>) =>
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const removeEntry = (id: string) =>
    setEntries((prev) => prev.filter((e) => e.id !== id));

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.flex}>
        <DateHeader />

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets>
          {entries.length === 0 ? (
            <View style={styles.empty}>
              <ThemedText type="small" themeColor="textSecondary">
                No items yet — tap + to add one.
              </ThemedText>
            </View>
          ) : (
            entries.map((entry) => (
              <CalorieRow
                key={entry.id}
                entry={entry}
                onChange={(patch) => updateEntry(entry.id, patch)}
                onRemove={() => removeEntry(entry.id)}
              />
            ))
          )}
        </ScrollView>

        {/* Bottom bar: running total + add button, kept clear of the tab bar. */}
        <View style={[styles.bottomBar, { borderTopColor: theme.backgroundElement }]}>
          <View>
            <ThemedText type="small" themeColor="textSecondary">
              Total
            </ThemedText>
            <ThemedText type="subtitle">{total.toLocaleString()} cal</ThemedText>
          </View>
          <Pressable
            onPress={addEntry}
            style={[styles.addButton, { backgroundColor: theme.text }]}>
            <ThemedText type="title" style={[styles.addPlus, { color: theme.background }]}>
              +
            </ThemedText>
          </Pressable>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  listContent: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: Spacing.six,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  addButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPlus: {
    fontSize: 32,
    lineHeight: 38,
  },
});
