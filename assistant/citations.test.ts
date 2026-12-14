import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateCitations, summarizeAlerts, renderAnswer, type ToolAlert } from './citations.ts';

const alerts: ToolAlert[] = [
  { id: 'a1', propertyId: 'site-4', detectionClass: 'person', createdAt: '2026-12-13T02:15:00Z' },
  { id: 'a2', propertyId: 'site-4', detectionClass: 'vehicle', createdAt: '2026-12-13T03:40:00Z' },
  { id: 'a3', propertyId: 'site-4', detectionClass: 'person', createdAt: '2026-12-13T01:05:00Z' },
  { id: 'a4', propertyId: 'site-4', detectionClass: 'trespass', createdAt: '2026-12-13T04:30:00Z' },
];

test('1a. valid and invalid citations, in order of first appearance', () => {
  const answer = 'A person was seen [alert:a3], then a car [alert:a2]. Also [alert:zz9].';
  assert.deepEqual(validateCitations(answer, alerts), { valid: ['a3', 'a2'], invalid: ['zz9'] });
});

test('1b. repeated citations are listed once', () => {
  const answer = '[alert:a1] and again [alert:a1] and [alert:bad] [alert:bad]';
  assert.deepEqual(validateCitations(answer, alerts), { valid: ['a1'], invalid: ['bad'] });
});

test('1c. an answer with no citations', () => {
  assert.deepEqual(validateCitations('Nothing happened.', alerts), { valid: [], invalid: [] });
});

test('2a. under the limit returns everything, newest first', () => {
  const s = summarizeAlerts(alerts, 10);
  assert.deepEqual(s.rows.map((a) => a.id), ['a4', 'a2', 'a1', 'a3']);
  assert.equal(s.truncated, false);
  assert.equal(s.total, 4);
});

test('2b. over the limit keeps the newest rows but counts all alerts', () => {
  const s = summarizeAlerts(alerts, 2);
  assert.deepEqual(s.rows.map((a) => a.id), ['a4', 'a2']);
  assert.deepEqual(s.countsByClass, { person: 2, vehicle: 1, trespass: 1 });
  assert.equal(s.total, 4);
  assert.equal(s.truncated, true);
});

test('2c. does not change the input array', () => {
  const copy = alerts.map((a) => a.id);
  summarizeAlerts(alerts, 2);
  assert.deepEqual(alerts.map((a) => a.id), copy);
});

test('3. stretch: render links and mark unverified ids', () => {
  const out = renderAnswer('Seen [alert:a1] and [alert:nope].', alerts);
  assert.equal(out, 'Seen [alert a1](/alerts/a1) and [unverified].');
});
