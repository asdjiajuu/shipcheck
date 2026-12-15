import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreRelease, detectGaps, topRisks, reportAdf } from '../src/readiness.js';

const NOW = new Date('2026-11-22T00:00:00Z');
const fresh = '2026-11-20T00:00:00Z';
const base = (over = {}) => ({
  key: 'PROJ-1', summary: 'Login flow', status: 'In Progress',
  assignee: 'Ada', updated: fresh, blocked: false, hasSpecLink: true, estimate: 3,
  ...over,
});

test('clean release scores 100 and verdict Ship', () => {
  const r = scoreRelease([base(), base({ key: 'PROJ-2' })], NOW);
  assert.equal(r.score, 100);
  assert.equal(r.verdict, 'Ship');
  assert.deepEqual(r.gaps, []);
});

test('blocked issue deducts 15 and appears as a gap', () => {
  const r = scoreRelease([base({ blocked: true, blockedBy: 'PROJ-9' })], NOW);
  assert.equal(r.score, 85);
  assert.equal(r.gaps[0].type, 'blocked');
  assert.match(r.gaps[0].detail, /PROJ-9/);
});

test('unassigned + missing spec + unestimated stack, verdict drops', () => {
  const r = scoreRelease([base({ assignee: null, hasSpecLink: false, estimate: null })], NOW);
  assert.equal(r.score, 100 - 5 - 8 - 3);
  assert.equal(r.verdict, 'Ship with risks'); // 84 falls in the 60-84 band
});

test('many blocked issues hit the cap and verdict is Not ready', () => {
  const issues = Array.from({ length: 6 }, (_, i) => base({ key: `PROJ-${i}`, blocked: true }));
  const r = scoreRelease(issues, NOW);
  assert.equal(r.breakdown.blocked.deduction, 45); // capped, not 6*15
  assert.equal(r.score, 55);
  assert.equal(r.verdict, 'Not ready');
});

test('stale issues are detected only after 14 days', () => {
  const stale = base({ updated: '2026-11-01T00:00:00Z' });
  const recent = base({ key: 'PROJ-2', updated: '2026-11-15T00:00:00Z' });
  const gaps = detectGaps([stale, recent], NOW);
  assert.equal(gaps.filter((g) => g.type === 'stale').length, 1);
  assert.equal(gaps.find((g) => g.type === 'stale').key, 'PROJ-1');
});

test('empty project scores 100 with zero issues (no fake gaps)', () => {
  const r = scoreRelease([], NOW);
  assert.equal(r.score, 100);
  assert.equal(r.totalIssues, 0);
});

test('topRisks returns the largest deductions first', () => {
  const r = scoreRelease([base({ blocked: true }), base({ key: 'PROJ-2', assignee: null })], NOW);
  assert.equal(topRisks(r, 1)[0].type, 'blocked');
});

test('reportAdf builds a valid doc with a gap table', () => {
  const r = scoreRelease([base({ blocked: true })], NOW);
  const doc = reportAdf({ projectKey: 'PROJ', fixVersion: '2.4', result: r });
  assert.equal(doc.type, 'doc');
  assert.ok(JSON.stringify(doc).includes('85/100'));
  assert.ok(JSON.stringify(doc).includes('PROJ-1'));
});
