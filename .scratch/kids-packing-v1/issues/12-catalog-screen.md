# 12: Catalog screen

**What to build:** Ticket 02 built the Catalog in the domain module but no screen, so a parent cannot yet use it. Add the Catalog to the app's UI, following the style of the Kids screen: list the Items, add an Item (name, scope per Kid or shared, default Rule fixed or per day), edit it, Archive and restore it. Refusals (blank name, duplicate name, invalid Rule) are shown with their reason. This is a screen over the existing domain actions; no new domain rules.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] A parent can add an Item with a name, a scope and a default Rule (fixed number or number per day) from the app
- [ ] A parent can edit an Item's name, scope and Rule from the app
- [ ] A parent can Archive an Item and restore it; Archived Items are listed separately and marked as hidden from pickers
- [ ] A refused action shows its reason and changes nothing
- [ ] First launch with an empty Catalog shows a clear empty state
- [ ] Items survive closing the app and a reload
- [ ] The app still installs and opens offline (the service worker cache covers any new file)
