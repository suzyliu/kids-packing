// PURE DOMAIN MODULE: the whole domain model as an initial state plus one
// "state + action to state" function. No DOM, storage or clock access lives
// here. An action that breaks a rule returns the state unchanged apart from a
// refusal message and a flag, so the UI can show the reason. Lifted from the
// shape of PROTOTYPE-logic; this ticket (01) implements Kids only. Later
// tickets add Catalog, Rules, Templates and Trips to the same seam.

const clone = o => JSON.parse(JSON.stringify(o));

// Starter data: no Kids and an empty Catalog, so first launch is a clear
// empty state (spec user story 74).
export function initialState() {
  return {
    seq: 1,
    message: null,
    refusal: false,
    kids: [],        // { id, name, archived }
    catalog: [],     // Catalog Items (ticket 02)
    overrides: {},   // Kid Rules, "kidId:itemId" -> Rule (ticket 03)
    templates: [],   // Templates (ticket 04)
    trips: [],       // Trips (ticket 05)
  };
}

const kid = (s, id) => s.kids.find(k => k.id === id);
const item = (s, id) => s.catalog.find(i => i.id === id);

// Active Kids only: Archived Kids are hidden from pickers and new Trips.
export const activeKids = s => s.kids.filter(k => !k.archived);

// Active Catalog Items only: Archived Items are hidden from pickers and new Trips.
export const activeItems = s => s.catalog.filter(i => !i.archived);

// A Rule is either a fixed number or a number per day. A scope is either per
// Kid or shared.
const validRule = r =>
  !!r && ((r.type === 'fixed' && isCount(r.n)) || (r.type === 'perDay' && isCount(r.rate)));
const isCount = n => typeof n === 'number' && isFinite(n) && n >= 0;
const validScope = scope => scope === 'perKid' || scope === 'shared';

// How many of an Item to pack for a Rule at a Trip length in days. A fixed Rule
// ignores length; a per-day Rule scales by days and rounds up, with a small
// epsilon so a product that lands on a whole number is not pushed up by float
// noise.
export function quantityForRule(rule, days) {
  return rule.type === 'fixed' ? rule.n : Math.ceil(rule.rate * days - 1e-9);
}

// A name is taken if another entry already has it, ignoring case. Archived
// entries count, so restoring one can never create a duplicate.
const nameTaken = (list, name, exceptId) =>
  list.some(x => x.id !== exceptId && x.name.toLowerCase() === name.toLowerCase());

function fail(s, msg) { s.message = 'Refused: ' + msg; s.refusal = true; return s; }
function ok(s, msg)   { s.message = msg; s.refusal = false; return s; }

export function reduce(prev, a) {
  const s = clone(prev);
  switch (a.type) {
    case 'addKid': {
      const name = (a.name || '').trim();
      if (!name) return fail(s, 'a Kid needs a name.');
      if (nameTaken(s.kids, name)) return fail(s, 'a Kid called ' + name + ' already exists.');
      s.kids.push({ id: 'k' + (s.seq++), name, archived: false });
      return ok(s, 'Added ' + name + '.');
    }
    case 'renameKid': {
      const k = kid(s, a.kidId);
      if (!k) return fail(s, 'that Kid does not exist.');
      const name = (a.name || '').trim();
      if (!name) return fail(s, 'a Kid needs a name.');
      if (nameTaken(s.kids, name, k.id)) return fail(s, 'a Kid called ' + name + ' already exists.');
      const was = k.name;
      k.name = name;
      return ok(s, 'Renamed ' + was + ' to ' + name + '.');
    }
    case 'archiveKid': {
      const k = kid(s, a.kidId);
      if (!k) return fail(s, 'that Kid does not exist.');
      if (k.archived) return fail(s, k.name + ' is already Archived.');
      k.archived = true;
      return ok(s, k.name + ' is Archived: hidden from pickers and new Trips, and kept on past Trips.');
    }
    case 'restoreKid': {
      const k = kid(s, a.kidId);
      if (!k) return fail(s, 'that Kid does not exist.');
      if (!k.archived) return fail(s, k.name + ' is not Archived.');
      k.archived = false;
      return ok(s, k.name + ' is restored.');
    }
    case 'addCatalogItem': {
      const name = (a.name || '').trim();
      if (!name) return fail(s, 'an Item needs a name.');
      if (nameTaken(s.catalog, name)) return fail(s, 'an Item called ' + name + ' already exists.');
      if (!validScope(a.scope)) return fail(s, "an Item's scope must be per Kid or shared.");
      if (!validRule(a.rule)) return fail(s, 'an Item needs a default Rule (a fixed number or a number per day).');
      s.catalog.push({ id: 'i' + (s.seq++), name, scope: a.scope, rule: clone(a.rule), archived: false });
      return ok(s, 'Added ' + name + '.');
    }
    case 'editCatalogItem': {
      const it = item(s, a.itemId);
      if (!it) return fail(s, 'that Item does not exist.');
      // Only the provided fields change, and only if every provided field is
      // valid, so a refused edit changes nothing. Changing scope affects
      // Templates and future Trips only; an existing Trip carries its own copy
      // (ADR 0001).
      const name = a.name === undefined ? it.name : (a.name || '').trim();
      if (!name) return fail(s, 'an Item needs a name.');
      if (nameTaken(s.catalog, name, it.id)) return fail(s, 'an Item called ' + name + ' already exists.');
      if (a.scope !== undefined && !validScope(a.scope)) return fail(s, "an Item's scope must be per Kid or shared.");
      if (a.rule !== undefined && !validRule(a.rule)) return fail(s, 'an Item needs a default Rule (a fixed number or a number per day).');
      it.name = name;
      if (a.scope !== undefined) it.scope = a.scope;
      if (a.rule !== undefined) it.rule = clone(a.rule);
      return ok(s, 'Updated ' + it.name + '.');
    }
    case 'archiveItem': {
      const it = item(s, a.itemId);
      if (!it) return fail(s, 'that Item does not exist.');
      if (it.archived) return fail(s, it.name + ' is already Archived.');
      it.archived = true;
      return ok(s, it.name + ' is Archived: hidden from pickers and new Trips; existing Templates and Trips keep working.');
    }
    case 'restoreItem': {
      const it = item(s, a.itemId);
      if (!it) return fail(s, 'that Item does not exist.');
      if (!it.archived) return fail(s, it.name + ' is not Archived.');
      it.archived = false;
      return ok(s, it.name + ' is restored.');
    }
  }
  return s;
}
