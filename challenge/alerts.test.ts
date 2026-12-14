import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PREDICTED_ORDER, sleep, getAlertTitle, loadAlerts, withTimeout, retry } from './alerts.ts';
import { fetchAlert } from './fakeApi.ts';
import { runSnippet } from './snippet.ts';

test('1. your predicted order matches what the snippet really logs', async () => {
  const actual: string[] = [];
  runSnippet((m) => actual.push(m));
  await new Promise((r) => setTimeout(r, 20));
  assert.deepEqual(PREDICTED_ORDER, actual);
});

test('2a. sleep waits about the right time', async () => {
  const start = Date.now();
  await sleep(50);
  const took = Date.now() - start;
  assert.ok(took >= 45, `resolved after ${took} ms, expected about 50 ms`);
});

test('2b. sleep does not block other code', async () => {
  const events: string[] = [];
  setTimeout(() => events.push('other timer'), 10);
  await sleep(40).then(() => events.push('sleep done'));
  assert.deepEqual(events, ['other timer', 'sleep done']);
});

test('3a. returns the title of a known alert', async () => {
  assert.equal(await getAlertTitle('a1'), 'Person at loading dock');
});

test('3b. returns "Unknown alert" when the fetch fails', async () => {
  assert.equal(await getAlertTitle('zzz'), 'Unknown alert');
});

test('4a. loads several alerts and reports failures, in order', async () => {
  const result = await loadAlerts(['a2', 'bad', 'a1', 'nope']);
  assert.deepEqual(result.ok.map((a) => a.id), ['a2', 'a1']);
  assert.deepEqual(result.failed, ['bad', 'nope']);
});

test('4b. fetches in parallel, not one after another', async () => {
  const start = Date.now();
  await loadAlerts(['slow', 'slow', 'slow']);
  const took = Date.now() - start;
  assert.ok(took < 1000, `took ${took} ms; three slow fetches in parallel should take about 500 ms`);
});

test('5a. resolves when the promise is fast enough', async () => {
  const alert = await withTimeout(fetchAlert('a3'), 200);
  assert.equal(alert.title, 'Gate left open');
});

test('5b. rejects with "timeout" when the promise is too slow', async () => {
  await assert.rejects(withTimeout(fetchAlert('slow'), 50), { message: 'timeout' });
});

test('5c. passes through the original error if it fails in time', async () => {
  await assert.rejects(withTimeout(fetchAlert('missing'), 200), { message: 'not found' });
});

test('6a. stretch: succeeds after two failures, waiting between tries', async () => {
  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error(`fail ${calls}`);
    return 'ok';
  };
  const start = Date.now();
  assert.equal(await retry(flaky, 3, 30), 'ok');
  assert.equal(calls, 3);
  assert.ok(Date.now() - start >= 55, 'expected two waits of about 30 ms');
});

test('6b. stretch: throws the last error when every attempt fails', async () => {
  let calls = 0;
  const broken = async () => {
    calls++;
    throw new Error(`fail ${calls}`);
  };
  await assert.rejects(retry(broken, 2, 10), { message: 'fail 2' });
  assert.equal(calls, 2);
});
