# 05: Start a Trip and pack it

**What to build:** From the Launcher, a parent taps "+ New Trip", picks a Template in the sheet, sets the length in days and chooses which Kids go, and gets a checklist grouped by Kid with a Shared section. They tick Lines off as they pack and see progress ("7 of 12 packed"). The Trip is a copy: it holds its own copy of every Rule and Override that applies (Template Overrides, Kid Rules and Item default Rules), so later changes to Kids, Templates or Items never change it (ADR 0001). Where a Kid's quantity is 0, no Line is made, and the Trip shows "Not packed: <Item> for <Kid> (<reason>)". Archived Kids cannot be added.

**Blocked by:** 04

**Status:** ready-for-agent

- [ ] Launcher with "+ New Trip" whose sheet lists the Templates, a length-in-days field and Kids chips (Archived Kids not offered)
- [ ] The generated Lines are right for several Kids: per-Kid Items once per Kid, Shared Items once, quantities from the precedence order
- [ ] Zero-quantity Items produce no Line but a "Not packed" record with the reason
- [ ] Tick and untick a Line; progress count and struck-through packed Lines
- [ ] Test: changing a Kid's Rule, a Template or an Item after creation does not change the existing Trip
- [ ] The Trip and its ticks persist across a reload
- [ ] Every behaviour above can be done from the app's screens, not only in the domain module
