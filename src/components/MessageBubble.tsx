// Part 1: show one message
//
// Show the message text.
// Above the text, show who wrote it: the author's name, or "You" if isMine.
// If message.status is 'sending', also show "Sending...".
// If message.status is 'failed', also show "Not sent".
// Use styles.mine for your own messages so they line up on the right.

import { StyleSheet, Text, View } from 'react-native';
import type { Message } from '../api';

interface Props {
  message: Message;
  isMine: boolean;
}

export default function MessageBubble({ message, isMine }: Props) {
  return (
    <View testID="message" style={styles.bubble}>
      {/* TODO */}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: '80%', alignSelf: 'flex-start', backgroundColor: '#1e293b', borderRadius: 12, padding: 10, marginBottom: 8 },
  mine: { alignSelf: 'flex-end', backgroundColor: '#2563eb' },
  author: { color: '#94a3b8', fontSize: 12, marginBottom: 2 },
  text: { color: 'white', fontSize: 15 },
  status: { color: '#cbd5e1', fontSize: 11, marginTop: 4 },
  failed: { color: '#fca5a5' },
});
