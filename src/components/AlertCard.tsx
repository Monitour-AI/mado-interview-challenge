// Part 1: show one alert
//
// Show the alert's title and camera name.
// If the alert is acknowledged, show the text "Acknowledged".
// Otherwise show a Pressable with the text "Acknowledge" that calls
// onAcknowledge with this alert's id when pressed.

import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Alert } from '../api';

interface Props {
  alert: Alert;
  onAcknowledge: (id: string) => void;
}

export default function AlertCard({ alert, onAcknowledge }: Props) {
  return (
    <View style={styles.card}>
      {/* TODO: title, camera, and either "Acknowledged" or an "Acknowledge" button */}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#111a2e', borderRadius: 10, padding: 14, marginBottom: 10 },
  title: { color: '#f1f5f9', fontSize: 16, fontWeight: '600' },
  camera: { color: '#94a3b8', marginTop: 2 },
  button: { marginTop: 10, backgroundColor: '#2563eb', borderRadius: 8, paddingVertical: 8, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '600' },
  done: { marginTop: 10, color: '#22c55e', fontWeight: '600' },
});
