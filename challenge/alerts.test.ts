import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getAlertTitle, loadAlerts, withTimeout, retry } from './alerts.ts';
import { fetchAlert } from './fakeApi.ts';

test('1a. returns the title of a known alert', async () => {
  assert.equal(await getAlertTitle('a1'), 'Person at loading dock');
});

test('1b. returns "Unknown alert" when the fetch fails', async () => {
  assert.equal(await getAlertTitle('zzz'), 'Unknown alert');
});

test('2a. loads several alerts and reports failures, in order', async () => {
  const result = await loadAlerts(['a2', 'bad', 'a1', 'nope']);
  assert.deepEqual(result.ok.map((a) => a.id), ['a2', 'a1']);
  assert.deepEqual(result.failed, ['bad', 'nope']);
});

test('2b. fetches in parallel, not one after another', async () => {
  const start = Date.now();
  await loadAlerts(['slow', 'slow', 'slow']);
  const took = Date.now() - start;
  assert.ok(took < 1000, `took ${took} ms; three slow fetches in parallel should take about 500 ms`);
});

test('3a. resolves when the promise is fast enough', async () => {
  const alert = await withTimeout(fetchAlert('a3'), 200);
  assert.equal(alert.title, 'Gate left open');
});

test('3b. rejects with "timeout" when the promise is too slow', async () => {
  await assert.rejects(withTimeout(fetchAlert('slow'), 50), { message: 'timeout' });
});

test('3c. passes through the original error if it fails in time', async () => {
  await assert.rejects(withTimeout(fetchAlert('missing'), 200), { message: 'not found' });
});

test('4a. stretch: succeeds after two failures', async () => {
  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error(`fail ${calls}`);
    return 'ok';
  };
  assert.equal(await retry(flaky, 3), 'ok');
  assert.equal(calls, 3);
});

test('4b. stretch: throws the last error when every attempt fails', async () => {
  let calls = 0;
  const broken = async () => {
    calls++;
    throw new Error(`fail ${calls}`);
  };
  await assert.rejects(retry(broken, 2), { message: 'fail 2' });
  assert.equal(calls, 2);
});
