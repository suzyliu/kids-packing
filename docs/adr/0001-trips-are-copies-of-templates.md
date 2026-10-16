# Trips are copies of Templates, not linked

A Trip is created as a copy of a Template. Editing a Template never changes existing Trips, because a half-packed Trip must not shift under the parent. The same holds for Kid and Item Rules: a Trip copies every Rule and Override that applies to it at creation, and recalculates (for example when its length changes) only from those copies. A Trip can push selected changes back to its Template (the Items and default length), so routines can still evolve from real use.

## Considered Options

- **Live link** (Template edits flow into unpacked Trips): rejected because it needs rules for half-packed Trips, hand-set quantities and Trip-only additions.
- **Kid and Item Rules read live** (only Template Overrides copied): rejected because changing a Kid's "never" mid-Trip would silently change an existing Trip's quantities when its length is edited.
