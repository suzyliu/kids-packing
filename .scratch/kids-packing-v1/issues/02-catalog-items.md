# 02: Catalog Items

**What to build:** A parent can build the Catalog: add Items with a name, a scope (per Kid or shared) and a default Rule (a fixed number, or a number per day), edit them, and Archive and restore them. Per-day quantities scale by length in days and round up. Archiving an Item that is in use hides it from pickers and new Trips but leaves existing Templates and Trips working. Changing an Item's scope affects Templates and future Trips only.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Add and edit an Item with name, scope and default Rule (fixed or per day)
- [ ] The quantity calculation for a Rule is tested (per-day rounds up, fractions of a day work, no float noise)
- [ ] Archive and restore an Item; Archived Items are hidden from pickers
- [ ] Changing an Item's scope is allowed and does not touch existing Trips
- [ ] Everything persists across a reload
