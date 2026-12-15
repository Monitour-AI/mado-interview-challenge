// Part 2: show the conversation
//
// Render one MessageBubble per message, in the order given.
// A message is "mine" when message.author equals currentUser.
// If there are no messages, show the text "No messages yet".

import { ScrollView, StyleSheet, Text } from 'react-native';
import type { Message } from '../api';
import MessageBubble from './MessageBubble';

interface Props {
  messages: Message[];
  currentUser: string;
}

export default function MessageList({ messages, currentUser }: Props) {
  // TODO
  return <ScrollView style={styles.list} />;
}

const styles = StyleSheet.create({
  list: { flex: 1, padding: 12 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 24 },
});
