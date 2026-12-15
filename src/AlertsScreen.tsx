// Part 3: load alerts and keep them in state
//
// 1. When the screen first appears, call fetchAlerts() once.
// 2. While waiting, show the text "Loading...".
//    If it fails, show the text "Could not load alerts".
// 3. Show the header text "<n> open", where n is the number of alerts
//    that are not acknowledged, for example "2 open".
// 4. Show the alerts with AlertList. When one is acknowledged, update state
//    so that alert has acknowledged: true. Do not change the old array.
//
// Part 4: add the FilterBar. Keep the selected filter in this component's
// state. "Open" shows only alerts that are not acknowledged.
//
// Part 5 (stretch): refresh the alerts by calling fetchAlerts() again every
// 10 seconds while the screen is shown. Stop when the screen goes away.

import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { fetchAlerts as defaultFetchAlerts, type Alert } from './api';
import AlertList from './components/AlertList';
import FilterBar, { type Filter } from './components/FilterBar';

interface Props {
  // Tests pass in their own fetchAlerts. You can ignore this and just use it.
  fetchAlerts?: () => Promise<Alert[]>;
}

export default function AlertsScreen({ fetchAlerts = defaultFetchAlerts }: Props) {
  // TODO
  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Alerts</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: '#0b1220' },
  header: { color: 'white', fontSize: 22, fontWeight: '700', marginBottom: 12 },
  muted: { color: '#94a3b8' },
  error: { color: '#f87171' },
});
