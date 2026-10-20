// Persistence gets a save, reload and compare check against the whole state,
// not a second test seam: it only stores what the domain module produces.
// fake-indexeddb stands in for the browser's IndexedDB.
import 'fake-indexeddb/auto';
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { initialState, reduce } from '../pwa-shell/domain.js';
import { loadState, saveState } from '../pwa-shell/persistence.js';

beforeEach(() => { indexedDB = new IDBFactory(); });

const run = (...actions) => actions.reduce((s, a) => reduce(s, a), initialState());

test('nothing saved yet loads as null', async () => {
  assert.equal(await loadState(), null);
});

test('the initial state survives a save and reload unchanged', async () => {
  await saveState(initialState());
  assert.deepEqual(await loadState(), initialState());
});

test('a state with Kids, including an Archived Kid, survives a save and reload unchanged', async () => {
  const withKids = run({ type: 'addKid', name: 'Leo' }, { type: 'addKid', name: 'Mia' });
  const s = reduce(withKids, { type: 'archiveKid', kidId: withKids.kids[0].id });
  assert.equal(s.kids[0].archived, true);
  await saveState(s);
  assert.deepEqual(await loadState(), s);
});

test('a state with Catalog Items, including an Archived Item, survives a save and reload unchanged', async () => {
  const withItems = run(
    { type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'perDay', rate: 6 } },
    { type: 'addCatalogItem', name: 'Sunscreen', scope: 'shared', rule: { type: 'fixed', n: 1 } },
  );
  const s = reduce(withItems, { type: 'archiveItem', itemId: withItems.catalog[1].id });
  assert.equal(s.catalog[1].archived, true);
  await saveState(s);
  assert.deepEqual(await loadState(), s);
});

test('saving replaces the whole previous state', async () => {
  await saveState(run({ type: 'addKid', name: 'Leo' }));
  const later = run({ type: 'addKid', name: 'Mia' });
  await saveState(later);
  assert.deepEqual(await loadState(), later);
});
