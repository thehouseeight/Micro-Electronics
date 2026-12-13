import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBootPhase,
  filterNetworkEntities,
  filterResearchProjects,
  generatePcbTraceGeometry,
  parseInitialViewFromQuery,
  validateContactSubmission,
} from './portalLogic';
import { NETWORK_ENTITIES, RESEARCH_PROJECTS } from '../data/labData';

test('parseInitialViewFromQuery handles default, autostart=1, and network section', () => {
  assert.deepEqual(parseInitialViewFromQuery(''), {
    skipIntro: false,
    initialSection: 'home',
  });
  assert.deepEqual(parseInitialViewFromQuery('?autostart=1'), {
    skipIntro: true,
    initialSection: 'research',
  });
  assert.deepEqual(parseInitialViewFromQuery('?section=laboratories'), {
    skipIntro: true,
    initialSection: 'laboratories',
  });
  assert.deepEqual(parseInitialViewFromQuery('?section=network'), {
    skipIntro: true,
    initialSection: 'network',
  });
});

test('computeBootPhase maps progress thresholds accurately', () => {
  const early = computeBootPhase(10);
  assert.equal(early.ringsReady, false);
  assert.equal(early.complete, false);

  const mid = computeBootPhase(55);
  assert.equal(mid.ringsReady, true);
  assert.equal(mid.tracesReady, true);
  assert.equal(mid.shieldReady, false);

  const done = computeBootPhase(100);
  assert.equal(done.complete, true);
  assert.equal(done.statusText, 'SYSTEM: INITIALIZED // 100% ONLINE');
});

test('filterResearchProjects filters by category and preserves all', () => {
  const all = filterResearchProjects(RESEARCH_PROJECTS, 'all');
  assert.equal(all.length, RESEARCH_PROJECTS.length);

  const biomed = filterResearchProjects(RESEARCH_PROJECTS, 'biomed');
  assert.ok(biomed.length > 0);
  assert.ok(biomed.every((p) => p.category === 'biomed'));
});

test('filterNetworkEntities filters partner groups accurately', () => {
  const all = filterNetworkEntities(NETWORK_ENTITIES, 'all');
  assert.equal(all.length, NETWORK_ENTITIES.length);

  const leadership = filterNetworkEntities(NETWORK_ENTITIES, 'leadership');
  assert.equal(leadership.length, 4);
  assert.ok(leadership.every((e) => e.name.includes('Dejan')));
});

test('validateContactSubmission enforces valid fields', () => {
  const invalid = validateContactSubmission({
    name: 'A',
    email: 'not-an-email',
    affiliation: '',
    topic: 'cleanroom',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.affiliation);
  assert.ok(invalid.errors.message);

  const valid = validateContactSubmission({
    name: 'Dr. Jordan Patel',
    email: 'j.patel@university.edu',
    affiliation: 'Biomedical Engineering Dept',
    topic: 'cleanroom',
    message: 'Requesting 150 mm lithography bay availability for Q3 shuttle.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('generatePcbTraceGeometry produces deterministic outward traces', () => {
  const tracesA = generatePcbTraceGeometry(1440, 900);
  const tracesB = generatePcbTraceGeometry(1440, 900);
  assert.equal(tracesA.length, 24);
  assert.deepEqual(tracesA, tracesB);
  assert.ok(tracesA.every((t) => t.points.length === 4));
});
