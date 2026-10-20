# 07: Edit an Open Trip

**What to build:** While packing, a parent can adjust the Open Trip. They can change its length in days, set a quantity by hand, add an Item to this Trip only, remove a Line, and remove a Kid. Changing the length recomputes every Line that is not hand-set from the Trip's own copied Rules. A Hand-set quantity ignores the length and beats every Rule, and is labelled "(hand-set)". If a packed Line's quantity goes up it becomes unpacked; if it goes down it stays packed. Lines skipped at creation are not created later. Removing a Kid with packed Lines is refused with an "unpack first" message.

**Blocked by:** 05

**Status:** ready-for-agent

- [ ] Change the length; non-hand-set Lines recompute, hand-set Lines stay
- [ ] Set a quantity by hand; it is labelled and kept through length changes
- [ ] Packed Line whose quantity rises becomes unpacked; one whose quantity falls stays packed
- [ ] Add an Item to this Trip only (not the Template); an Item already there for that Kid is refused
- [ ] Remove a Line from the Trip
- [ ] Remove a Kid with no packed Lines; refused with a reason when any are packed
- [ ] Changing a Kid's Rule after the Trip was created does not change its recalculation (tested)
- [ ] Edits persist across a reload
- [ ] Every behaviour above can be done from the app's screens, not only in the domain module
