# 11: Kids hardening

**What to build:** Follow-ups from the code review of ticket 01. The Kids slice works, but several rough edges would hurt on a real phone and should be fixed before more slices build on it: a reload shows a stale banner, the keyboard pops up on every render, saves are fragile, and the stored data can be evicted by the browser.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Transient feedback (the "Added Leo." / "Refused: ..." message and the refusal flag) is not saved or restored; a reload shows no stale banner
- [ ] The Add field is not focused on every render; Archive, Restore, tab switches and online/offline changes do not open the phone keyboard
- [ ] Saves are applied in order (one at a time), so rapid changes cannot land out of order
- [ ] A failed save is not silent: the parent is told that the last change was not saved
- [ ] The app asks the browser to keep its storage (`navigator.storage.persist()`) so data is not evicted
- [ ] Domain tests go only through "state + action to state": no assertions on `activeKids` or other helpers, and refusal tests compare the whole state, not just `.kids`
- [ ] The "unknown action leaves the state unchanged" test is removed or justified, since no spec requires it
- [ ] Small cleanups in the Kids code: one shared "Kid exists" check and one shared name check in the domain module, one shared open-and-transaction helper in the persistence module, clearer names for the terse domain helpers

**Out of scope:** a version field on stored state (ticket 09), the Home screen and empty tabs (later tickets), and a real-browser check of the load race (already fixed in the working app; the loading and failed screens are worth a quick look on a phone).
