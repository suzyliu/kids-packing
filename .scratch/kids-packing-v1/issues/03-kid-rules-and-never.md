# 03: Kid Rules and "never"

**What to build:** A parent can give a Kid their own Rule for an Item (for example more snacks for the youngest), or mark an Item as "never" for that Kid (a potty-trained Kid gets no nappies). The lookup of which Rule applies is tested for the levels that exist so far: a Kid's "never" beats a Kid's own Rule, which beats the Item's default Rule.

**Blocked by:** 02, 12

**Status:** ready-for-agent

- [ ] Set, change and remove a Kid's own Rule for an Item
- [ ] Mark an Item "never" for a Kid, and undo it
- [ ] Precedence is tested: Kid's "never", then the Kid's own Rule, then the Item default Rule
- [ ] The Kid screen shows each Kid's own Rules and "never" Items
- [ ] Everything persists across a reload
- [ ] Every behaviour above can be done from the app's screens, not only in the domain module
