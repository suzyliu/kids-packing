# 06: Trip lifecycle

**What to build:** There is at most one Open Trip. The Launcher shows it as a Resume card with progress, and lists Done Trips under Recent. A parent can mark an Open Trip Done. Starting a new Trip while one is Open asks first: the Create button reads "Mark <Trip> Done and start", with a notice showing the Open Trip's packed count, and cancelling changes nothing. A Done Trip is read-only history with its ticks kept, and every edit to it is refused with a clear reason.

**Blocked by:** 05

**Status:** ready-for-agent

- [ ] Resume card with progress for the Open Trip; Recent lists Done Trips
- [ ] Mark an Open Trip Done
- [ ] Starting a Trip while one is Open is refused unless the parent agrees to mark it Done; cancelling leaves everything unchanged
- [ ] A Done Trip refuses ticks, quantity edits, additions, Kid removal and length changes, each with a reason
- [ ] The behaviours above are tested through the domain module, including the agreement path
- [ ] Open and Done states persist across a reload
- [ ] Every behaviour above can be done from the app's screens, not only in the domain module
