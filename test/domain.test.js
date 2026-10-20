// Tests go through the one seam: the domain module's "state + action to
// state" function. They assert on the resulting state and refusal messages
// only, never on internal helpers, object identity or the DOM.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialState, reduce, activeKids } from '../pwa-shell/domain.js';

// Run a list of actions from the initial state, returning the final state.
const run = (...actions) => actions.reduce((s, a) => reduce(s, a), initialState());

test('first launch is a clear empty state: no Kids, empty Catalog', () => {
  const s = initialState();
  assert.deepEqual(s.kids, []);
  assert.deepEqual(s.catalog, []);
  assert.equal(s.message, null);
  assert.equal(s.refusal, false);
});

test('a parent can add a Kid by name', () => {
  const s = run({ type: 'addKid', name: 'Leo' });
  assert.equal(s.kids.length, 1);
  assert.equal(s.kids[0].name, 'Leo');
  assert.equal(s.kids[0].archived, false);
  assert.equal(s.refusal, false);
});

test('adding a Kid trims surrounding whitespace', () => {
  const s = run({ type: 'addKid', name: '  Mia  ' });
  assert.equal(s.kids[0].name, 'Mia');
});

test('adding a Kid with a blank name is refused, state unchanged', () => {
  const before = run({ type: 'addKid', name: 'Leo' });
  const after = reduce(before, { type: 'addKid', name: '   ' });
  assert.equal(after.refusal, true);
  assert.match(after.message, /needs a name/);
  assert.deepEqual(after.kids, before.kids);
});

test('a parent can rename a Kid', () => {
  const start = run({ type: 'addKid', name: 'Loe' });
  const id = start.kids[0].id;
  const s = reduce(start, { type: 'renameKid', kidId: id, name: 'Leo' });
  assert.equal(s.kids[0].name, 'Leo');
  assert.equal(s.refusal, false);
});

test('renaming a missing Kid is refused', () => {
  const s = reduce(initialState(), { type: 'renameKid', kidId: 'nope', name: 'Leo' });
  assert.equal(s.refusal, true);
  assert.match(s.message, /does not exist/);
});

test('renaming a Kid to a blank name is refused, name unchanged', () => {
  const start = run({ type: 'addKid', name: 'Leo' });
  const id = start.kids[0].id;
  const s = reduce(start, { type: 'renameKid', kidId: id, name: '  ' });
  assert.equal(s.refusal, true);
  assert.equal(s.kids[0].name, 'Leo');
});

test('a parent can Archive a Kid; an Archived Kid is hidden from pickers', () => {
  const start = run({ type: 'addKid', name: 'Mia' }, { type: 'addKid', name: 'Leo' });
  const leo = start.kids[1].id;
  const s = reduce(start, { type: 'archiveKid', kidId: leo });
  assert.equal(s.kids[1].archived, true);
  // Hidden from pickers: active Kids no longer include the Archived one.
  assert.deepEqual(activeKids(s).map(k => k.name), ['Mia']);
});

test('Archiving an already Archived Kid is refused', () => {
  const start = run({ type: 'addKid', name: 'Leo' });
  const id = start.kids[0].id;
  const once = reduce(start, { type: 'archiveKid', kidId: id });
  const twice = reduce(once, { type: 'archiveKid', kidId: id });
  assert.equal(twice.refusal, true);
  assert.match(twice.message, /already Archived/);
  assert.equal(twice.kids[0].archived, true);
});

test('a parent can restore an Archived Kid back into pickers', () => {
  const start = run({ type: 'addKid', name: 'Leo' });
  const id = start.kids[0].id;
  const archived = reduce(start, { type: 'archiveKid', kidId: id });
  const restored = reduce(archived, { type: 'restoreKid', kidId: id });
  assert.equal(restored.kids[0].archived, false);
  assert.deepEqual(activeKids(restored).map(k => k.name), ['Leo']);
});

test('restoring a Kid who is not Archived is refused', () => {
  const start = run({ type: 'addKid', name: 'Leo' });
  const id = start.kids[0].id;
  const s = reduce(start, { type: 'restoreKid', kidId: id });
  assert.equal(s.refusal, true);
  assert.match(s.message, /not Archived/);
});

test('reduce does not mutate the previous state', () => {
  const before = initialState();
  reduce(before, { type: 'addKid', name: 'Leo' });
  assert.deepEqual(before.kids, []);
});

test('an unknown action leaves the state unchanged', () => {
  const start = run({ type: 'addKid', name: 'Leo' });
  const s = reduce(start, { type: 'noSuchAction' });
  assert.deepEqual(s.kids, start.kids);
});
