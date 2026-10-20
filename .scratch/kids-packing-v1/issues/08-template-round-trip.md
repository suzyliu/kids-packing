# 08: Template round-trip

**What to build:** A parent can start a Trip with no Template (the "No Template" row in the New Trip sheet), which opens an empty Trip with "Add Items" from the Catalog. Any Trip can be saved as a new Template, carrying its Rule Overrides. A Trip created from a Template can be pushed back to it: the Template's Items become exactly the Items that have a Line on the Trip, and its default length becomes the Trip's length. Hand-set quantities are pushed only if the parent asks, as fixed Template Overrides. Existing Trips never change. Updating from a blank Trip is refused with a pointer to "Save as new Template". Updating from a Done Trip is allowed. An Item skipped for every Kid drops out of the Template on update (accepted).

**Blocked by:** 07

**Status:** ready-for-agent

- [ ] "No Template" row starts an empty Trip with Add Items
- [ ] Save as new Template works from any Trip and carries Overrides (a later Override edit on that Template does not fail)
- [ ] Update Template from a Trip: Items equal the Items with a Line, default length equals the Trip's length
- [ ] Hand-set quantities are pushed only on request, as fixed Overrides
- [ ] Existing Trips stay unchanged after a Template update; the next Trip from it reflects the update
- [ ] Update from a blank Trip is refused with a reason; from a Done Trip it is allowed
- [ ] Tested through the domain module, including the Item that drops out because no Kid needs it
- [ ] Every behaviour above can be done from the app's screens, not only in the domain module
