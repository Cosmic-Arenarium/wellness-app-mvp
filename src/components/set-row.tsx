/** One set within an exercise: auto-numbered, with weight and reps inputs. */

import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { ExerciseSet } from '@/lib/types';

interface Props {
  index: number; // 0-based; displayed as "Set {index + 1}"
  set: ExerciseSet;
  onChange: (patch: Partial<ExerciseSet>) => void;
  onRemove: () => void;
}

export function SetRow({ index, set, onChange, onRemove }: Props) {
  const theme = useTheme();
  const onlyNumeric = (text: string) => text.replace(/[^0-9.]/g, '');

  return (
    <View style={styles.row}>
      <ThemedText type="smallBold" style={styles.setLabel}>
        Set {index + 1}
      </ThemedText>

      <View style={styles.field}>
        <TextInput
          value={set.weight}
          onChangeText={(t) => onChange({ weight: onlyNumeric(t) })}
          placeholder="0"
          placeholderTextColor={theme.textSecondary}
          keyboardType="decimal-pad"
          style={[styles.input, { color: theme.text, borderColor: theme.backgroundSelected }]}
        />
        <ThemedText type="small" themeColor="textSecondary">
          lb
        </ThemedText>
      </View>

      <View style={styles.field}>
        <TextInput
          value={set.reps}
          onChangeText={(t) => onChange({ reps: t.replace(/[^0-9]/g, '') })}
          placeholder="0"
          placeholderTextColor={theme.textSecondary}
          keyboardType="number-pad"
          style={[styles.input, { color: theme.text, borderColor: theme.backgroundSelected }]}
        />
        <ThemedText type="small" themeColor="textSecondary">
          reps
        </ThemedText>
      </View>

      <Pressable onPress={onRemove} hitSlop={8} style={styles.delete}>
        <ThemedText type="small" themeColor="textSecondary">
          ✕
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  setLabel: {
    width: 48,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    flex: 1,
  },
  input: {
    flex: 1,
    fontSize: 16,
    textAlign: 'right',
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Spacing.two,
  },
  delete: {
    paddingLeft: Spacing.one,
  },
});
