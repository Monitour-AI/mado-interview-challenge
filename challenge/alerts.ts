// Write the four functions below so the tests in alerts.test.ts pass.
// Start with Part 1. Run the tests with: npm test

import { fetchAlert, type Alert } from './fakeApi.ts';

// Part 1: handle an error
// Return the title of the alert with this id.
// If fetchAlert fails for any reason, return "Unknown alert" instead of throwing.
export async function getAlertTitle(id: string): Promise<string> {
  // TODO
  throw new Error('not implemented');
}

// Part 2: load several alerts at once
// Fetch all the ids at the same time (not one after another).
// Return the alerts that loaded in `ok`, and the ids that failed in `failed`.
// Keep the same order as `ids`.
export async function loadAlerts(ids: string[]): Promise<{ ok: Alert[]; failed: string[] }> {
  // TODO
  throw new Error('not implemented');
}

// Part 3: give up if it takes too long
// Resolve with the same value as `promise` if it settles within `ms` milliseconds.
// Otherwise reject with new Error("timeout").
// If `promise` rejects in time, reject with its error.
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  // TODO
  throw new Error('not implemented');
}

// Part 4 (stretch): try again
// Call `fn`. If it throws, call it again, up to `attempts` calls in total.
// Return the first successful result. If every call fails, throw the last error.
export async function retry<T>(fn: () => Promise<T>, attempts: number): Promise<T> {
  // TODO
  throw new Error('not implemented');
}
