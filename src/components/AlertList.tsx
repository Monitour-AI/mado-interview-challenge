// Part 2: show a list of alerts
//
// Render one AlertCard for each alert, passing onAcknowledge down.
// If there are no alerts, show the text "No alerts" instead.

import { StyleSheet, Text, View } from 'react-native';
import type { Alert } from '../api';
import AlertCard from './AlertCard';

interface Props {
  alerts: Alert[];
  onAcknowledge: (id: string) => void;
}

export default function AlertList({ alerts, onAcknowledge }: Props) {
  // TODO
  return <View />;
}

const styles = StyleSheet.create({
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 24 },
});
