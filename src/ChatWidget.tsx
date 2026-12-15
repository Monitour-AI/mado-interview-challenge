// Part 4: make the chat live
//
// 1. When the widget first appears, load earlier messages with
//    api.fetchMessages(). Show "Loading..." until they arrive.
// 2. Listen for new messages with api.subscribe(...) and add each one to the
//    end of the list. Stop listening when the widget goes away.
// 3. When the user sends a message:
//    - add it straight away with author currentUser and status 'sending',
//      so it appears before the server answers (an "optimistic" update);
//    - call api.sendMessage(text);
//    - when it succeeds, replace that message with the one the server returns;
//    - if it fails, keep it but set its status to 'failed'.
//    Never change the old messages array; always build a new one.
//
// Part 5 (stretch): the header has a button. When the chat is open it reads
// "Hide chat" and hides everything except the header when pressed. When
// hidden it reads "Open chat". While hidden, count messages that arrive and
// show "<n> new" in the header, for example "2 new". Opening resets the count.

import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { createChatApi, type ChatApi, type Message } from './api';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';

interface Props {
  currentUser?: string;
  // Tests pass in their own api. You can ignore this and just use it.
  api?: ChatApi;
}

const DEFAULT_USER = 'Ava (Operator)';
const liveApi = createChatApi(DEFAULT_USER);

export default function ChatWidget({ currentUser = DEFAULT_USER, api = liveApi }: Props) {
  // TODO
  return (
    <View style={styles.widget}>
      <View style={styles.header}>
        <Text style={styles.title}>Chat with supervisor</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  widget: { flex: 1, maxWidth: 420, width: '100%', alignSelf: 'center', backgroundColor: '#0b1220', borderColor: '#1e293b', borderWidth: 1, borderRadius: 14, overflow: 'hidden' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, backgroundColor: '#111a2e' },
  title: { color: 'white', fontWeight: '700', fontSize: 16, flex: 1 },
  badge: { backgroundColor: '#ef4444', color: 'white', fontSize: 12, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  toggle: { color: '#93c5fd' },
  muted: { color: '#94a3b8', padding: 12 },
});
