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

// Active Kids only: Archived Kids are hidden from pickers and new Trips.
export const activeKids = s => s.kids.filter(k => !k.archived);

function fail(s, msg) { s.message = 'Refused: ' + msg; s.refusal = true; return s; }
function ok(s, msg)   { s.message = msg; s.refusal = false; return s; }

export function reduce(prev, a) {
  const s = clone(prev);
  switch (a.type) {
    case 'addKid': {
      const name = (a.name || '').trim();
      if (!name) return fail(s, 'a Kid needs a name.');
      s.kids.push({ id: 'k' + (s.seq++), name, archived: false });
      return ok(s, 'Added ' + name + '.');
    }
    case 'renameKid': {
      const k = kid(s, a.kidId);
      if (!k) return fail(s, 'that Kid does not exist.');
      const name = (a.name || '').trim();
      if (!name) return fail(s, 'a Kid needs a name.');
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
  }
  return s;
}
