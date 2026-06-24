/**
 * One exercise container: a name field plus its list of sets. Owns all of its
 * own set mutations and bubbles the updated exercise up via `onChange`.
 */

import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { SetRow } from '@/components/set-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { makeId } from '@/lib/storage';
import type { Exercise, ExerciseSet } from '@/lib/types';

interface Props {
  exercise: Exercise;
  onChange: (next: Exercise) => void;
  onRemove: () => void;
}

export function ExerciseCard({ exercise, onChange, onRemove }: Props) {
  const theme = useTheme();

  const setName = (name: string) => onChange({ ...exercise, name });

  const addSet = () =>
    onChange({
      ...exercise,
      sets: [...exercise.sets, { id: makeId(), weight: '', reps: '' }],
    });

  const updateSet = (id: string, patch: Partial<ExerciseSet>) =>
    onChange({
      ...exercise,
      sets: exercise.sets.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });

  const removeSet = (id: string) =>
    onChange({ ...exercise, sets: exercise.sets.filter((s) => s.id !== id) });

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.header}>
        <TextInput
          value={exercise.name}
          onChangeText={setName}
          placeholder="Exercise name"
          placeholderTextColor={theme.textSecondary}
          style={[styles.nameInput, { color: theme.text }]}
          returnKeyType="done"
        />
        <Pressable onPress={onRemove} hitSlop={8} style={styles.delete}>
          <ThemedText type="small" themeColor="textSecondary">
            Remove
          </ThemedText>
        </Pressable>
      </View>

      {exercise.sets.length > 0 && (
        <View style={styles.sets}>
          {exercise.sets.map((set, i) => (
            <SetRow
              key={set.id}
              index={i}
              set={set}
              onChange={(patch) => updateSet(set.id, patch)}
              onRemove={() => removeSet(set.id)}
            />
          ))}
        </View>
      )}

      <Pressable
        onPress={addSet}
        style={[styles.addSet, { borderColor: theme.backgroundSelected }]}>
        <ThemedText type="smallBold" themeColor="textSecondary">
          + Add set
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  nameInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    paddingVertical: Spacing.one,
  },
  delete: {
    paddingLeft: Spacing.two,
  },
  sets: {
    gap: Spacing.two,
  },
  addSet: {
    alignSelf: 'flex-start',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
