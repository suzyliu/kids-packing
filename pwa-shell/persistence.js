// PERSISTENCE: loads and saves the whole domain state to IndexedDB on the
// device, so Kids and the rest of the state survive closing the app and a
// reload (and a restart). It holds no domain logic: it only stores and
// returns the opaque state object the domain module produces. Backup
// export/import is a separate concern (ticket 09).

const DB = 'kids-packing';
const STORE = 'state';
const KEY = 'whole';

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Return the saved state, or null if nothing has been saved yet.
export async function loadState() {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).get(KEY);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  } finally {
    db.close();
  }
}

// Save the whole state, replacing whatever was there.
export async function saveState(state) {
  const db = await open();
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(state, KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
