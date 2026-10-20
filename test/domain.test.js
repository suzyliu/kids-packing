// Tests go through the one seam: the domain module's "state + action to
// state" function. They assert on the resulting state and refusal messages
// only, never on internal helpers, object identity or the DOM.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialState, reduce, activeKids, activeItems, quantityForRule } from '../pwa-shell/domain.js';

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

// --- Catalog Items (ticket 02) ---

test('a parent can add an Item with a name, a scope and a fixed default Rule', () => {
  const s = run({ type: 'addCatalogItem', name: 'Water bottle', scope: 'perKid', rule: { type: 'fixed', n: 1 } });
  assert.equal(s.catalog.length, 1);
  assert.equal(s.catalog[0].name, 'Water bottle');
  assert.equal(s.catalog[0].scope, 'perKid');
  assert.deepEqual(s.catalog[0].rule, { type: 'fixed', n: 1 });
  assert.equal(s.catalog[0].archived, false);
  assert.equal(s.refusal, false);
});

test('a parent can add a shared Item with a per-day default Rule', () => {
  const s = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'shared', rule: { type: 'perDay', rate: 6 } });
  assert.equal(s.catalog[0].scope, 'shared');
  assert.deepEqual(s.catalog[0].rule, { type: 'perDay', rate: 6 });
});

test('adding an Item trims the name', () => {
  const s = run({ type: 'addCatalogItem', name: '  Snacks  ', scope: 'perKid', rule: { type: 'fixed', n: 2 } });
  assert.equal(s.catalog[0].name, 'Snacks');
});

test('adding an Item with a blank name is refused, Catalog unchanged', () => {
  const before = run({ type: 'addCatalogItem', name: 'Snacks', scope: 'perKid', rule: { type: 'fixed', n: 2 } });
  const after = reduce(before, { type: 'addCatalogItem', name: '  ', scope: 'perKid', rule: { type: 'fixed', n: 1 } });
  assert.equal(after.refusal, true);
  assert.match(after.message, /needs a name/);
  assert.deepEqual(after.catalog, before.catalog);
});

test('adding an Item with an unknown scope is refused', () => {
  const s = run({ type: 'addCatalogItem', name: 'Snacks', scope: 'whole-family', rule: { type: 'fixed', n: 1 } });
  assert.equal(s.refusal, true);
  assert.match(s.message, /scope/);
  assert.deepEqual(s.catalog, []);
});

test('adding an Item without a valid default Rule is refused', () => {
  const s = run({ type: 'addCatalogItem', name: 'Snacks', scope: 'perKid', rule: { type: 'maybe', n: 1 } });
  assert.equal(s.refusal, true);
  assert.match(s.message, /default Rule/);
  assert.deepEqual(s.catalog, []);
});

test('a parent can edit an Item name and default Rule', () => {
  const start = run({ type: 'addCatalogItem', name: 'Snaks', scope: 'perKid', rule: { type: 'fixed', n: 1 } });
  const id = start.catalog[0].id;
  const s = reduce(start, { type: 'editCatalogItem', itemId: id, name: 'Snacks', rule: { type: 'perDay', rate: 2 } });
  assert.equal(s.catalog[0].name, 'Snacks');
  assert.deepEqual(s.catalog[0].rule, { type: 'perDay', rate: 2 });
  assert.equal(s.catalog[0].scope, 'perKid');
  assert.equal(s.refusal, false);
});

test('editing a missing Item is refused', () => {
  const s = reduce(initialState(), { type: 'editCatalogItem', itemId: 'nope', name: 'X' });
  assert.equal(s.refusal, true);
  assert.match(s.message, /does not exist/);
});

test('editing an Item to a blank name is refused, name unchanged', () => {
  const start = run({ type: 'addCatalogItem', name: 'Snacks', scope: 'perKid', rule: { type: 'fixed', n: 1 } });
  const id = start.catalog[0].id;
  const s = reduce(start, { type: 'editCatalogItem', itemId: id, name: '   ' });
  assert.equal(s.refusal, true);
  assert.equal(s.catalog[0].name, 'Snacks');
});

test("changing an Item's scope is allowed and does not touch existing Trips", () => {
  // A Trip carries its own copy of its Lines (ADR 0001), so a Catalog scope
  // change must leave any existing Trip untouched. Trips are built in a later
  // ticket; here we seed one as a fixture and assert it is left identical.
  const start = run({ type: 'addCatalogItem', name: 'Sunscreen', scope: 'perKid', rule: { type: 'fixed', n: 1 } });
  const id = start.catalog[0].id;
  const seeded = { ...start, trips: [{ id: 't1', lines: [{ itemId: id, kidId: 'k1', qty: 1 }] }] };
  const s = reduce(seeded, { type: 'editCatalogItem', itemId: id, scope: 'shared' });
  assert.equal(s.catalog[0].scope, 'shared');
  assert.equal(s.refusal, false);
  assert.deepEqual(s.trips, seeded.trips);
});

test('a parent can Archive an Item; an Archived Item is hidden from pickers', () => {
  const start = run(
    { type: 'addCatalogItem', name: 'Sunscreen', scope: 'shared', rule: { type: 'fixed', n: 1 } },
    { type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'perDay', rate: 6 } },
  );
  const nappies = start.catalog[1].id;
  const s = reduce(start, { type: 'archiveItem', itemId: nappies });
  assert.equal(s.catalog[1].archived, true);
  assert.deepEqual(activeItems(s).map(i => i.name), ['Sunscreen']);
});

test('Archiving an already Archived Item is refused', () => {
  const start = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'perDay', rate: 6 } });
  const id = start.catalog[0].id;
  const once = reduce(start, { type: 'archiveItem', itemId: id });
  const twice = reduce(once, { type: 'archiveItem', itemId: id });
  assert.equal(twice.refusal, true);
  assert.match(twice.message, /already Archived/);
  assert.equal(twice.catalog[0].archived, true);
});

test('a parent can restore an Archived Item back into pickers', () => {
  const start = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'perDay', rate: 6 } });
  const id = start.catalog[0].id;
  const archived = reduce(start, { type: 'archiveItem', itemId: id });
  const restored = reduce(archived, { type: 'restoreItem', itemId: id });
  assert.equal(restored.catalog[0].archived, false);
  assert.deepEqual(activeItems(restored).map(i => i.name), ['Nappies']);
});

test('restoring an Item that is not Archived is refused', () => {
  const start = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'perDay', rate: 6 } });
  const id = start.catalog[0].id;
  const s = reduce(start, { type: 'restoreItem', itemId: id });
  assert.equal(s.refusal, true);
  assert.match(s.message, /not Archived/);
});

// --- Quantity calculation for a Rule (ticket 02) ---

test('a fixed Rule ignores the Trip length', () => {
  assert.equal(quantityForRule({ type: 'fixed', n: 1 }, 1), 1);
  assert.equal(quantityForRule({ type: 'fixed', n: 3 }, 0.5), 3);
  assert.equal(quantityForRule({ type: 'fixed', n: 0 }, 2), 0);
});

test('a per-day Rule scales by length and rounds up', () => {
  assert.equal(quantityForRule({ type: 'perDay', rate: 6 }, 1), 6);
  assert.equal(quantityForRule({ type: 'perDay', rate: 6 }, 2), 12);
  assert.equal(quantityForRule({ type: 'perDay', rate: 2 }, 0.3), 1); // 0.6 -> 1
  assert.equal(quantityForRule({ type: 'perDay', rate: 6 }, 0.25), 2); // 1.5 -> 2
});

test('a per-day Rule works with fractions of a day', () => {
  assert.equal(quantityForRule({ type: 'perDay', rate: 6 }, 0.5), 3); // exactly 3
  assert.equal(quantityForRule({ type: 'perDay', rate: 4 }, 0.75), 3); // exactly 3
});

test('a per-day product that lands on a whole number is not pushed up by float noise', () => {
  // 25 * 0.28 is 7 mathematically but 7.000000000000001 in floating point;
  // a naive ceil would wrongly give 8.
  assert.equal(quantityForRule({ type: 'perDay', rate: 25 }, 0.28), 7);
});

// A refused action changes nothing but the message: compare the whole state.
const withoutMessage = ({ message, refusal, ...rest }) => rest;

test('a refused edit changes nothing: a valid name with an invalid scope leaves the name alone', () => {
  const start = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'perDay', rate: 6 } });
  const s = reduce(start, { type: 'editCatalogItem', itemId: start.catalog[0].id, name: 'Wipes', scope: 'nope' });
  assert.equal(s.refusal, true);
  assert.deepEqual(withoutMessage(s), withoutMessage(start));
});

test('a refused edit changes nothing: a valid scope with an invalid Rule leaves the scope alone', () => {
  const start = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'perDay', rate: 6 } });
  const s = reduce(start, { type: 'editCatalogItem', itemId: start.catalog[0].id, scope: 'shared', rule: { type: 'bogus' } });
  assert.equal(s.refusal, true);
  assert.deepEqual(withoutMessage(s), withoutMessage(start));
});

test('adding a Kid with the same name as another Kid is refused, ignoring case and spacing', () => {
  const start = run({ type: 'addKid', name: 'Leo' });
  const s = reduce(start, { type: 'addKid', name: '  leo ' });
  assert.equal(s.refusal, true);
  assert.deepEqual(withoutMessage(s), withoutMessage(start));
});

test('adding a Kid with the name of an Archived Kid is refused', () => {
  const start = run({ type: 'addKid', name: 'Leo' }, { type: 'archiveKid', kidId: 'k1' });
  const s = reduce(start, { type: 'addKid', name: 'Leo' });
  assert.equal(s.refusal, true);
  assert.deepEqual(withoutMessage(s), withoutMessage(start));
});

test('renaming a Kid to another Kid\'s name is refused', () => {
  const start = run({ type: 'addKid', name: 'Leo' }, { type: 'addKid', name: 'Mia' });
  const s = reduce(start, { type: 'renameKid', kidId: 'k2', name: 'LEO' });
  assert.equal(s.refusal, true);
  assert.deepEqual(withoutMessage(s), withoutMessage(start));
});

test('a Kid can be renamed to a different capitalisation of their own name', () => {
  const start = run({ type: 'addKid', name: 'leo' });
  const s = reduce(start, { type: 'renameKid', kidId: 'k1', name: 'Leo' });
  assert.equal(s.refusal, false);
  assert.equal(s.kids[0].name, 'Leo');
});

test('adding an Item with the same name as another Item is refused, ignoring case and spacing', () => {
  const start = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'fixed', n: 1 } });
  const s = reduce(start, { type: 'addCatalogItem', name: ' nappies', scope: 'shared', rule: { type: 'fixed', n: 2 } });
  assert.equal(s.refusal, true);
  assert.deepEqual(withoutMessage(s), withoutMessage(start));
});

test('editing an Item to another Item\'s name is refused', () => {
  const start = run(
    { type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'fixed', n: 1 } },
    { type: 'addCatalogItem', name: 'Wipes', scope: 'perKid', rule: { type: 'fixed', n: 1 } },
  );
  const s = reduce(start, { type: 'editCatalogItem', itemId: start.catalog[1].id, name: 'NAPPIES' });
  assert.equal(s.refusal, true);
  assert.deepEqual(withoutMessage(s), withoutMessage(start));
});

test('an Item can be edited keeping its own name', () => {
  const start = run({ type: 'addCatalogItem', name: 'Nappies', scope: 'perKid', rule: { type: 'fixed', n: 1 } });
  const s = reduce(start, { type: 'editCatalogItem', itemId: start.catalog[0].id, name: 'Nappies', scope: 'shared' });
  assert.equal(s.refusal, false);
  assert.equal(s.catalog[0].scope, 'shared');
});
