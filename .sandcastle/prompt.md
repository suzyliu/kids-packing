# Context

Recent commits:

!`git log --oneline -10`

Tickets and their status:

!`grep -H "^\*\*Status:\*\*" .scratch/kids-packing-v1/issues/*.md`

# Task

You are building Kids Packing, a phone-installable app for a parent to build and tick off packing checklists for outings with their kids.

## Read first

- `CONTEXT.md`: the domain glossary. Use these terms exactly in code, tests and commit messages (Kid, Item, Catalog, Template, Trip, Rule, Override, Line, Archived). Do not use the "Avoid" synonyms.
- `docs/adr/0001-trips-are-copies-of-templates.md`: a Trip copies every Rule and Override at creation; later changes never alter an existing Trip.
- `.scratch/kids-packing-v1/spec.md`: the full spec.
- `prototype/PROTOTYPE-logic.html`: the working domain logic. Lift the pure logic only, not the page code. The spec lists where it differs.

## Pick the ticket

Tickets are in `.scratch/kids-packing-v1/issues/`, numbered in dependency order. Choose the lowest-numbered ticket whose `Status` is `ready-for-agent` and whose "Blocked by" tickets all have `Status: done`. Skip any ticket with `Status: ready-for-human`. If none qualify, say so and stop.

## How to work

- Do exactly one ticket. Do not start the next one.
- Work test-first (red, green, refactor). Tests go through the one seam: the domain module's "state + action to state" function. Assert on resulting state and refusal messages only, never on internals or the DOM.
- Keep the domain module pure: no DOM, storage or clock access.
- A ticket is not done until a parent can do what it describes from the app's screens, not only through the domain module. Build the screen in the same ticket, in the style of the existing screens, and add any new file to the service worker cache (bump its version) so the app still opens offline.
- Match the existing code and comment style. No new dependencies unless the ticket requires one.
- Do not change `CONTEXT.md` or the ADR. If the work shows a term or rule is wrong, note it in the ticket file under a "Notes" heading and continue with the closest reading.

## Finish

1. Run the full test suite; it must pass.
2. Tick the ticket's acceptance criteria and set its `Status` to `done`.
3. Commit with a message naming the ticket and using the glossary terms.

# Done

When the ticket is complete, or no ticket qualifies, output <promise>COMPLETE</promise>.
