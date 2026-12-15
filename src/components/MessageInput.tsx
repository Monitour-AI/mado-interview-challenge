// Part 3: type and send a message
//
// Keep what the user types in state (useState), shown in the TextInput.
// Use placeholder="Type a message".
// Pressing the "Send" button calls onSend with the text, trimmed of spaces,
// then clears the input.
// If the trimmed text is empty, do nothing.

import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

interface Props {
  onSend: (text: string) => void;
}

export default function MessageInput({ onSend }: Props) {
  // TODO
  return <View style={styles.row} />;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, padding: 12, borderTopWidth: 1, borderColor: '#1e293b' },
  input: { flex: 1, backgroundColor: '#0f172a', color: 'white', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  send: { backgroundColor: '#2563eb', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  sendText: { color: 'white', fontWeight: '600' },
});
