import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ActionQueue, type QueuedAction, type SendResult } from './actionQueue.ts';

const alwaysOk = async (): Promise<SendResult> => 'ok';

test('1. pending() returns actions oldest first', () => {
  const q = new ActionQueue();
  q.enqueue('A', 'acknowledge', 1);
  q.enqueue('B', 'escalate', 2);
  assert.deepEqual(q.pending().map((a) => a.alertId), ['A', 'B']);
});

test('2. a newer action for the same alert replaces the old one', () => {
  const q = new ActionQueue();
  q.enqueue('A', 'acknowledge', 1);
  q.enqueue('B', 'acknowledge', 2);
  q.enqueue('A', 'false_positive', 3);
  const p = q.pending();
  assert.equal(p.length, 2);
  assert.deepEqual(p.map((a) => `${a.alertId}:${a.type}`), ['B:acknowledge', 'A:false_positive']);
});

test('3a. flush sends in order and empties the queue on success', async () => {
  const q = new ActionQueue();
  const a = q.enqueue('A', 'acknowledge', 1);
  const b = q.enqueue('B', 'escalate', 2);
  const seen: string[] = [];
  const report = await q.flush(async (x) => { seen.push(x.alertId); return 'ok'; });
  assert.deepEqual(seen, ['A', 'B']);
  assert.deepEqual(report, { sent: [a.id, b.id], dropped: [] });
  assert.equal(q.pending().length, 0);
});

test('3b. a conflict drops the action and continues', async () => {
  const q = new ActionQueue();
  const a = q.enqueue('A', 'acknowledge', 1);
  const b = q.enqueue('B', 'acknowledge', 2);
  const report = await q.flush(async (x) => (x.alertId === 'A' ? 'conflict' : 'ok'));
  assert.deepEqual(report, { sent: [b.id], dropped: [a.id] });
  assert.equal(q.pending().length, 0);
});

test('3c. a network error stops the flush and keeps the rest in order', async () => {
  const q = new ActionQueue();
  const a = q.enqueue('A', 'acknowledge', 1);
  q.enqueue('B', 'acknowledge', 2);
  q.enqueue('C', 'escalate', 3);
  const report = await q.flush(async (x) => (x.alertId === 'B' ? 'network_error' : 'ok'));
  assert.deepEqual(report, { sent: [a.id], dropped: [] });
  assert.deepEqual(q.pending().map((x) => x.alertId), ['B', 'C']);
  const second = await q.flush(alwaysOk);
  assert.equal(second.sent.length, 2);
});

test('4. stretch: overlapping flush calls share one run', async () => {
  const q = new ActionQueue();
  q.enqueue('A', 'acknowledge', 1);
  let calls = 0;
  const slowSend = async (_: QueuedAction): Promise<SendResult> => {
    calls++;
    await new Promise((r) => setTimeout(r, 20));
    return 'ok';
  };
  const [r1, r2] = await Promise.all([q.flush(slowSend), q.flush(slowSend)]);
  assert.equal(calls, 1);
  assert.deepEqual(r1, r2);
});
