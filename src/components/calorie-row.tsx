/** One food line item: name field, calorie field, and a delete button. */

import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { CalorieEntry } from '@/lib/types';

interface Props {
  entry: CalorieEntry;
  onChange: (patch: Partial<CalorieEntry>) => void;
  onRemove: () => void;
}

export function CalorieRow({ entry, onChange, onRemove }: Props) {
  const theme = useTheme();

  return (
    <View style={[styles.row, { backgroundColor: theme.backgroundElement }]}>
      <TextInput
        value={entry.name}
        onChangeText={(name) => onChange({ name })}
        placeholder="Item name"
        placeholderTextColor={theme.textSecondary}
        style={[styles.nameInput, { color: theme.text }]}
        returnKeyType="done"
      />
      <TextInput
        value={entry.calories}
        onChangeText={(text) => onChange({ calories: text.replace(/[^0-9]/g, '') })}
        placeholder="0"
        placeholderTextColor={theme.textSecondary}
        keyboardType="number-pad"
        style={[styles.calInput, { color: theme.text }]}
      />
      <ThemedText type="small" themeColor="textSecondary">
        cal
      </ThemedText>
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
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
  },
  nameInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.one,
  },
  calInput: {
    width: 64,
    fontSize: 16,
    textAlign: 'right',
    paddingVertical: Spacing.one,
  },
  delete: {
    paddingLeft: Spacing.one,
  },
});
