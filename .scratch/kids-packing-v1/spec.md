Status: ready-for-agent

# Kids Packing v1

## Problem Statement

A parent heading out with their kids rebuilds the same packing list in their head every time, and gets it wrong in small ways: how many nappies for a half-day versus a weekend, that one Kid no longer needs nappies, that another needs extra outfits this time. They want a checklist that is right for this outing, quick to tick off on a phone while packing (often offline), and that learns from real use without surprising them halfway through packing.

## Solution

A phone-installable app for one parent on one device. The parent keeps a Catalog of reusable Items and a list of Kids, builds Templates for routine outings, and starts a Trip from a Template (or blank). The Trip's checklist is generated per Kid and Shared, with quantities worked out from Rules scaled by the Trip's length in days. The parent ticks Lines off as they pack, can hand-set any quantity, and can mark the Trip Done. Done Trips are kept as read-only history. A Trip can push changes back to its Template. Data lives on the device, with a one-tap Backup for export and import.

Vocabulary below follows `CONTEXT.md`. The decision to copy rather than link is in ADR 0001.

## User Stories

1. As a parent, I want to add a Kid by name, so that Items can be packed for them.
2. As a parent, I want to rename a Kid, so that a mistyped name does not stay on every Trip.
3. As a parent, I want to Archive a Kid who no longer goes on outings, so that they stop appearing in pickers without losing past Trips.
4. As a parent, I want to restore an Archived Kid, so that I can bring them back if I archived by mistake.
5. As a parent, I want an Archived Kid to be impossible to add to any Trip, so that I cannot pack for someone who is not going.
6. As a parent, I want existing Trips to keep an Archived Kid's Lines, so that history and a half-packed Trip are not rewritten.
7. As a parent, I want to add an Item to the Catalog with a name, a scope (per Kid or shared) and a default Rule, so that I do not retype it for every Trip.
8. As a parent, I want a default Rule that is either a fixed number or a number per day, so that nappies scale with length and a water bottle does not.
9. As a parent, I want per-day Rules rounded up, so that I never pack too few.
10. As a parent, I want to edit an Item's name or default Rule, so that I can correct it over time.
11. As a parent, I want changing an Item's scope to affect only Templates and future Trips, so that a Trip I am packing does not change under me.
12. As a parent, I want to Archive a Catalog Item that is in use, so that it disappears from pickers and new Trips but existing Templates and Trips keep working.
13. As a parent, I want to restore an Archived Item, so that I can use it again.
14. As a parent, I want to give a Kid their own Rule for an Item, so that the youngest gets more snacks than the eldest.
15. As a parent, I want to mark an Item as "never" for a Kid, so that a potty-trained Kid gets no nappies.
16. As a parent, I want a Kid's "never" to beat every other Rule except a Hand-set quantity, so that it is reliable.
17. As a parent, I want to see why a Kid has no Line for an Item ("not packed: never needed by Leo"), so that a missing Line is not mistaken for a bug.
18. As a parent, I want to create a Template with a name, a set of Items and a default length in days, so that routine outings are one tap to start.
19. As a parent, I want a default length that can be a fraction of a day (half a day, a quarter), so that a meal out is not rounded up to a full day.
20. As a parent, I want to override a Rule on a Template for all Kids, so that a "beach day" gets more water without changing the Catalog.
21. As a parent, I want to override a Rule on a Template for one Kid, so that a routine can differ per Kid.
22. As a parent, I want the order of precedence to be predictable (Kid's "never", Template override for that Kid, Template override for all Kids, the Kid's own Rule, the Item's default Rule), so that I can reason about a quantity.
23. As a parent, I want to delete or Archive a Template, so that old routines do not clutter the Launcher.
24. As a parent, I want to rename a Template, so that it matches how I think of the outing.
25. As a parent, I want to start a Trip from a Template by picking its tile or choosing it in the New Trip sheet, so that starting is fast.
26. As a parent, I want the New Trip sheet to let me set the length in days and choose which Kids go, so that the checklist matches this outing.
27. As a parent, I want a Trip started from a Template to be a copy, so that editing the Template later never shifts a Trip I am packing.
28. As a parent, I want a Trip to copy every Rule and Override that applies to it at creation, including Kid and Item Rules, so that changing a Kid's Rule mid-Trip cannot silently change quantities.
29. As a parent, I want to start a blank Trip with no Template, so that a one-off outing does not need a routine.
30. As a parent, I want a blank Trip to start empty with an "Add Items" action, so that I build the list from the Catalog.
31. As a parent, I want to save a blank Trip (or any Trip) as a new Template, so that a one-off becomes a routine if it repeats.
32. As a parent, I want the Launcher to open with one "+ New Trip" button, whose sheet lists my Templates plus a "No Template" row, so that every way of starting a Trip is in one place.
33. As a parent, I want the Launcher to show my Open Trip as a Resume card with progress ("7 of 12 packed"), so that I can pick up where I left off.
34. As a parent, I want Recent Trips listed below, so that I can look back at what I packed.
35. As a parent, I want only one Open Trip at a time, so that there is never doubt about which list I am packing.
36. As a parent, I want starting a new Trip while one is Open to ask me to mark the Open Trip Done first, naming it and showing its packed count, so that I do not do it by accident.
37. As a parent, I want to cancel out of that sheet with nothing changed, so that a wrong tap is harmless.
38. As a parent, I want a Done Trip to stay as read-only history with its ticks intact, so that I can check what I took last time.
39. As a parent, I want to mark an Open Trip Done myself, so that I can finish a Trip without starting another.
40. As a parent, I want a Done Trip to refuse edits with a clear reason, so that history is trustworthy.
41. As a parent, I want the checklist grouped by Kid with a Shared section, so that I pack one Kid's bag at a time.
42. As a parent, I want to tick a Line to mark it packed and tick it again to unpack it, so that I can correct a slip.
43. As a parent, I want packed Lines visually struck through, so that I can see what is left at a glance.
44. As a parent, I want to see progress ("7 of 12 packed") on the Trip, so that I know how far along I am.
45. As a parent, I want each Line to show its quantity, so that I know how many to pack.
46. As a parent, I want to set a quantity by hand on a Line, so that this outing can differ from the Rule.
47. As a parent, I want a Hand-set quantity to ignore the Trip's length and beat every Rule, so that my number sticks.
48. As a parent, I want hand-set Lines labelled "(hand-set)", so that I can tell them apart from calculated ones.
49. As a parent, I want to change the Trip's length on an Open Trip, so that a day trip that became overnight is easy to fix.
50. As a parent, I want changing the length to recompute every Line that is not hand-set, so that quantities stay right.
51. As a parent, I want a packed Line whose quantity goes up to become unpacked, so that a tick always means "this many are packed".
52. As a parent, I want a packed Line whose quantity goes down to stay packed, so that I do not repack something I already have enough of.
53. As a parent, I want changing the length not to create Lines that were skipped at creation because their quantity was 0, so that existing Trips stay stable.
54. As a parent, I want to add an Item to this Trip only, so that one-off extras do not change my Template.
55. As a parent, I want an Item already on the Trip for a Kid to be refused with a reason, so that I do not get duplicates.
56. As a parent, I want to remove a Line from an Open Trip, so that I can drop something I will not bring.
57. As a parent, I want to remove a Kid from an Open Trip only when they have no packed Lines, so that I do not lose work by accident.
58. As a parent, I want to be told to unpack first when removing a Kid with packed items, so that the refusal is actionable.
59. As a parent, I want to push a Trip's Items and default length back to its Template, so that routines evolve from real use.
60. As a parent, I want updating a Template from a Trip to make the Template's Items exactly the Items that have a Line on that Trip, so that the Template matches what I actually packed.
61. As a parent, I want Hand-set quantities not pushed unless I choose to, so that a one-off "4 outfits" does not become the routine.
62. As a parent, I want to choose to push Hand-set quantities as fixed Template Overrides, so that a lasting change can be kept.
63. As a parent, I want updating a Template to leave existing Trips unchanged, so that nothing I am packing shifts.
64. As a parent, I want to update a Template from a Done Trip, so that I can capture lessons after the outing.
65. As a parent, I want updating a Template from a blank Trip refused with "use Save as new Template", so that I understand why.
66. As a parent, I want Save as new Template to carry the Trip's Rule Overrides, so that the new Template behaves like the Trip.
67. As a parent, I want all my data stored on my device, so that the app works at the playground with no signal.
68. As a parent, I want the app installable on my phone's home screen, so that it opens like any other app.
69. As a parent, I want the installed app to open offline, so that I can pack with no connection.
70. As a parent, I want my data to survive closing the app and restarting the phone, so that a half-packed Trip is still there.
71. As a parent, I want a Backup action that exports everything to a file, so that a lost phone does not lose my Templates.
72. As a parent, I want to import a Backup, with a warning that it replaces the current data, so that I can restore on a new phone.
73. As a parent, I want an import of a malformed or wrong-version file refused with a clear message and the current data untouched, so that a bad file cannot destroy my list.
74. As a parent, I want sensible starter data (no Kids, an empty Catalog) with a clear empty state, so that first launch is not confusing.
75. As a parent, I want the app to use phone-sized touch targets, so that I can tick Lines with one hand while packing.

## Implementation Decisions

- **Core domain module.** A single pure module holds the whole domain model. It exposes an initial state and one function that takes the current state plus an action and returns the next state. It has no DOM, storage or clock access. An action that breaks a rule returns the state unchanged with a refusal message (and a flag marking it a refusal) so the UI can show the reason. The logic prototype already has this shape, covering Catalog, Kids, Templates, Trips, Overrides and the Trip lifecycle, and is the starting point.
- **State shape.** Kids, Catalog, Kid Rules (per Kid per Item), Templates (name, default length in days, Items, Overrides), and Trips (name, originating Template or none, length in days, Kids, Lines, skipped records, status Open or Done, and a copy of the Overrides that apply). Each Line holds an Item, an optional Kid, a quantity, a hand-set flag, a packed flag and an ad hoc flag.
- **Copy at creation.** Per ADR 0001, a Trip holds copies of all Rules and Overrides that apply to it: Template Overrides, Kid Rules and Item default Rules. Recalculation on a length change reads only those copies. This replaces the prototype behaviour where Kid Rules were read live. The Trip must therefore snapshot Kid Rules and the relevant Item default Rules when it is created.
- **Rules.** A Rule is either fixed (n) or per day (rate). A per-day quantity is the rate times the Trip's length in days, rounded up (with a small epsilon to avoid float noise). Length is in days only, fractions allowed.
- **Precedence.** Hand-set quantity on the Line beats everything. Then, in order: a Kid's "never" (fixed 0), Template Override for that Kid, Template Override for all Kids, the Kid's own Rule, the Item default Rule. A Template Override replaces the whole Rule (fixed or per day). Prototype snippet (from `PROTOTYPE-logic`, the precedence decision):

  ```
  ruleFor(item, kid, templateOverrides):
    if kidRule is fixed 0            -> never
    if templateOverrides[kid:item]   -> Template Override for that Kid
    if templateOverrides[item]       -> Template Override for all Kids
    if kidRule                       -> the Kid's own Rule
    else                             -> the Item's default Rule
  quantity = fixed ? n : ceil(rate * days)
  ```
- **Skipped Items.** At Trip creation, a per-Kid Item whose quantity is 0 produces no Line but a skipped record with the reason (for example "never needed by Leo"), shown on the Trip as "Not packed". Shared Items always produce one Line.
- **Length change.** Recompute all non-hand-set, non-ad-hoc Lines from the Trip's copied Rules. Hand-set Lines stay. Lines are not created or removed retroactively. A packed Line whose quantity rises becomes unpacked; one whose quantity falls stays packed.
- **Trip lifecycle.** At most one Open Trip. Creating a Trip while one is Open is refused unless the caller agrees to mark the Open Trip Done. Done Trips reject toggles, quantity edits, Item additions, Kid removal and length changes.
- **Removing a Kid** is refused if the Kid has packed Lines on the Trip, with an "unpack first" message. Otherwise it removes the Kid and their Lines. Archived Kids cannot be added to a Trip. New actions beyond the prototype: remove a Line from an Open Trip, and mark a Line unpacked automatically when quantity rises.
- **Template updates from a Trip.** The Template's Items become exactly the Items that have a Line on the Trip, and its default length becomes the Trip's length. Hand-set quantities are pushed only on request, as fixed Template Overrides. A Trip with no Template refuses and points to Save as new Template. Updating from a Done Trip is allowed. Consequence accepted by the developer: an Item skipped for every Kid drops out of the Template on update.
- **Save as new Template** copies the Trip's Items, length and applicable Overrides. The prototype omits the Overrides, which makes later edits on that Template fail; the real implementation must include them.
- **Archived.** Archiving a Kid or Catalog Item hides it from pickers and new Trips, is restorable, and leaves Templates and Trips working. An Item's scope stays editable and affects Templates and future Trips only.
- **Persistence module.** Loads and saves the whole state to IndexedDB on the device. It holds no domain logic. A separate Backup module serialises the whole state to a JSON file with a version field, validates a file on import before replacing anything, and refuses malformed or unsupported-version files.
- **App shell.** A static installable web app with a manifest, icons and a cache-first service worker, as in the existing shell (verified on the developer's Android phone through USB port forwarding). The real hosting origin must be chosen before real data is entered, since stored data belongs to the origin.
- **UI.** A thin layer that dispatches actions and renders state. The Launcher is the first screen. It has a "Where to?" header and a single "+ New Trip" button whose sheet lists Templates plus a "No Template" row. It also has a Resume card with progress for the Open Trip and a Recent list of Done Trips. The sheet has a length-in-days field and Kids chips, and the Create button reads "Mark <Trip> Done and start" when a Trip is Open. The Trip checklist groups Lines by Kid with a Shared section, with a progress bar and large tick targets. Templates, Kids, Catalog and Backup are reachable from the Launcher.

## Testing Decisions

- **Good tests** send actions to the core module and assert on the resulting state or refusal: Lines, quantities, packed flags, Trip status, Template contents, skipped records and messages. They never assert on internal helper functions, object identity or how the DOM looks.
- **The one seam** is the core domain module's "state + action to state" function. Every rule in this spec that is about domain behaviour is tested there. No other seam is introduced.
- **Scenarios to cover** (many already exist as the guided walkthroughs in the logic prototype): two Kids with one on "never"; length change with a hand-set quantity; Template copy not linked (the next Trip differs, the old one does not); Rule precedence including Template Overrides and the Kid's "never"; one Open Trip and the mark-Done agreement; Done Trips refusing edits; refusing to remove a Kid with packed Lines; refusing to update a Template from a blank Trip; pushing hand-set quantities; Kid Rule changes after Trip creation not affecting that Trip's recalculation; packed Line unpacking when quantity rises; Template update dropping Items without Lines; Archived Kid cannot be added; blank Trip then Save as new Template carrying Overrides.
- **Persistence and Backup** are not a second seam. They get a save, reload and compare check against the whole state, plus import refusal cases (not JSON, wrong version, missing fields) that leave the stored state untouched.
- **Prior art:** `PROTOTYPE-logic.html` has the reducer and the guided walkthroughs, which are the starting acceptance scenarios. There are no automated tests in the repo yet.
- **Not automated:** the visual layout, the installed-app and offline behaviour (checked by hand on a phone, as with the existing shell).

## Out of Scope

- Syncing or sharing between parents or devices, accounts, or any backend.
- Unpacking (return trips), bags or containers, and weights.
- Adults as modelled people. Only Kids are modelled, and parent needs go in Shared Items.
- An hourly length unit or an hourly Rule type.
- Linking Templates to existing Trips, or copying a Trip from another Trip. Save as Template is the only reuse path.
- Notifications, reminders, weather-based suggestions.
- Multi-household or multi-language support.
- Choosing and setting up the real hosting origin (needed before real use, but a separate task).
- A "show all Kids by Item" checklist view.

## Further Notes

- Decisions came from a grilling session; prototypes in `prototype/` encode several (the first-screen variants, the logic reducer, the Template-update policies and the blank-Trip entry). The prototypes are throwaway: lift the pure logic, not the page code.
- Known prototype gap: "Save as new Template" omits Overrides. Fixed in this spec.
- Hosting origin matters: IndexedDB belongs to the origin, so a later URL change loses data unless the Backup is used.
- `CONTEXT.md` is the source of truth for terms and ADR 0001 for the copy rule.
