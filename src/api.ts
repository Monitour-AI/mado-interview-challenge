// A pretend Monitour API. You do not need to change this file.

export type Severity = 'low' | 'medium' | 'high';

export interface Alert {
  id: string;
  title: string;
  camera: string;
  severity: Severity;
  acknowledged: boolean;
}

const SAMPLE: Alert[] = [
  { id: 'a1', title: 'Person at loading dock', camera: 'Dock 2', severity: 'high', acknowledged: false },
  { id: 'a2', title: 'Vehicle in fire lane', camera: 'North lot', severity: 'medium', acknowledged: false },
  { id: 'a3', title: 'Gate left open', camera: 'Main gate', severity: 'low', acknowledged: true },
];

// Resolves with a fresh copy of the sample alerts after a short delay.
export async function fetchAlerts(): Promise<Alert[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return SAMPLE.map((a) => ({ ...a }));
}
