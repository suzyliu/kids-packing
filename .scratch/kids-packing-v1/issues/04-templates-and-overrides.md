# 04: Templates and Overrides

**What to build:** A parent can create, edit, rename and Archive Templates: a named set of Items with a default length in days (fractions allowed). A Template can carry Overrides that replace the whole Rule for all Kids or for one Kid, for example more water on a beach day. The full precedence order is now in place and tested, strongest first: a Kid's "never", a Template Override for that Kid, a Template Override for all Kids, the Kid's own Rule, the Item default Rule.

**Blocked by:** 02, 03

**Status:** ready-for-agent

- [ ] Create, edit, rename and Archive a Template with Items and a default length in days
- [ ] Add and remove a Template Override for all Kids or for one Kid; an Override replaces the whole Rule (fixed or per day)
- [ ] The full precedence order is tested, including a Kid's "never" beating a Template Override
- [ ] Archived Items cannot be added to a Template, and existing Templates keep working
- [ ] Everything persists across a reload
- [ ] Every behaviour above can be done from the app's screens, not only in the domain module
