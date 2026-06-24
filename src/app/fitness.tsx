/** Fitness tab — a per-day list of exercises, each holding its own sets. */

import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DateHeader } from '@/components/date-header';
import { ExerciseCard } from '@/components/exercise-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { makeId } from '@/lib/storage';
import { useDayData } from '@/lib/use-day-data';
import type { Exercise } from '@/lib/types';

export default function FitnessScreen() {
  const theme = useTheme();
  const [exercises, setExercises] = useDayData<Exercise>('workouts');

  const addExercise = () =>
    setExercises((prev) => [...prev, { id: makeId(), name: '', sets: [] }]);

  const updateExercise = (next: Exercise) =>
    setExercises((prev) => prev.map((e) => (e.id === next.id ? next : e)));

  const removeExercise = (id: string) =>
    setExercises((prev) => prev.filter((e) => e.id !== id));

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.flex}>
        <DateHeader />

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets>
          {exercises.length === 0 ? (
            <View style={styles.empty}>
              <ThemedText type="small" themeColor="textSecondary">
                No exercises yet — tap + to add one.
              </ThemedText>
            </View>
          ) : (
            exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                onChange={updateExercise}
                onRemove={() => removeExercise(exercise.id)}
              />
            ))
          )}
        </ScrollView>

        <View style={[styles.bottomBar, { borderTopColor: theme.backgroundElement }]}>
          <ThemedText type="small" themeColor="textSecondary">
            {exercises.length} {exercises.length === 1 ? 'exercise' : 'exercises'}
          </ThemedText>
          <Pressable
            onPress={addExercise}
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
    gap: Spacing.three,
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
