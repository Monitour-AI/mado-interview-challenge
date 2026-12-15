// Part 4: choose a filter
//
// Show two Pressables with the text "All" and "Open".
// Pressing one calls onChange with 'all' or 'open'.
// The selected one should look different (use styles.selected).
// This component does not keep its own state; its parent owns `value`.

import { Pressable, StyleSheet, Text, View } from 'react-native';

export type Filter = 'all' | 'open';

interface Props {
  value: Filter;
  onChange: (next: Filter) => void;
}

export default function FilterBar({ value, onChange }: Props) {
  // TODO
  return <View style={styles.bar} />;
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  option: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#1e293b' },
  selected: { backgroundColor: '#2563eb' },
  optionText: { color: 'white' },
});
