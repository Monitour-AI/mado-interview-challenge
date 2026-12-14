// Six short parts, easiest first. Run the tests with: npm test
// Parts 1 and 2 are about setTimeout and the order code runs in.
// Parts 3 to 6 use the pretend API in fakeApi.ts.

import { fetchAlert, type Alert } from './fakeApi.ts';

// Part 1: predict the order
// This is the code in snippet.ts:
//
//   log('start');
//   setTimeout(() => log('timeout'), 0);
//   Promise.resolve().then(() => log('promise'));
//   (async () => {
//     log('async start');
//     await null;
//     log('after await');
//   })();
//   log('end');
//
// In what order are the six messages logged? Fill in the array, then be ready
// to explain why.
export const PREDICTED_ORDER: string[] = [
  // TODO
];

// Part 2: wait without blocking
// Return a promise that resolves after `ms` milliseconds. Use setTimeout.
export function sleep(ms: number): Promise<void> {
  // TODO
  throw new Error('not implemented');
}

// Part 3: handle an error
// Return the title of the alert with this id.
// If fetchAlert fails for any reason, return "Unknown alert" instead of throwing.
export async function getAlertTitle(id: string): Promise<string> {
  // TODO
  throw new Error('not implemented');
}

// Part 4: load several alerts at once
// Fetch all the ids at the same time (not one after another).
// Return the alerts that loaded in `ok`, and the ids that failed in `failed`.
// Keep the same order as `ids`.
export async function loadAlerts(ids: string[]): Promise<{ ok: Alert[]; failed: string[] }> {
  // TODO
  throw new Error('not implemented');
}

// Part 5: give up if it takes too long
// Resolve with the same value as `promise` if it settles within `ms` milliseconds.
// Otherwise reject with new Error("timeout").
// If `promise` rejects in time, reject with its error.
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  // TODO
  throw new Error('not implemented');
}

// Part 6 (stretch): try again
// Call `fn`. If it throws, wait `delayMs` milliseconds and call it again,
// up to `attempts` calls in total. Return the first successful result.
// If every call fails, throw the last error.
export async function retry<T>(fn: () => Promise<T>, attempts: number, delayMs: number): Promise<T> {
  // TODO
  throw new Error('not implemented');
}
