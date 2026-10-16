# Kids Packing

A household app for parents to build and tick off a packing checklist for outings with their kids. Pack-out only.

## Language

**Kid**:
A child in the household whom items are packed for. Adults are not modelled.
_Avoid_: Child, person, member

**Item**:
Something that can be packed, either for each Kid or shared across the whole Trip.
_Avoid_: Thing, product

**Catalog**:
The household's list of reusable Items, each with a name, whether it is per Kid or shared, and a default Rule. Templates and Trips refer to Catalog Items rather than holding free text.
_Avoid_: Library, item list

**Shared item**:
An Item packed once per Trip regardless of how many Kids go.
_Avoid_: Common item, group item

**Template**:
A saved routine: a named set of Items with a default Trip length, used to start new Trips. Updating a Template from a Trip makes its Items exactly the Items that have a Line on that Trip.
_Avoid_: Preset, list, routine

**Trip**:
One specific outing with a length in days (fractions allowed, such as half a day; days are the only unit), an optional start date, a set of Kids, and a checklist of lines to pack. Created as a copy of a Template, or started blank (a one-off Trip with no Template, which can be saved as a Template). A Trip carries its own copy of every Rule and Override that applies to it, so later changes to Kids, Templates or Items never alter an existing Trip. A Trip is either Open or Done, and at most one Trip is Open at a time.
_Avoid_: Outing, packing list

**Open Trip**:
The Trip currently being packed. There is zero or one.
_Avoid_: Active Trip, current Trip

**Done Trip**:
A Trip that is no longer being packed; kept as read-only history. A parent marks an Open Trip done, or agrees to do so when starting a new Trip.
_Avoid_: Past Trip, finished Trip, closed Trip

**Rule**:
How many of an Item to pack: either a fixed number, or a number per day scaled by the Trip's length and rounded up.
_Avoid_: Formula, quantity logic

**Override**:
A Rule that replaces another for a specific Kid or Template. Order of precedence, strongest first: a Kid's "never" (0), a Template override for that Kid, a Template override for all Kids, the Kid's own Rule, the Item's default Rule.
_Avoid_: Exception, custom quantity

**Hand-set quantity**:
A plain number typed onto a Trip's Line that ignores Trip length and beats every Rule. It reaches a Template only if the parent chooses to push it back.
_Avoid_: Manual quantity, edited quantity

**Archived**:
The state of a Catalog Item or Kid that was "deleted" while in use. Hidden from pickers and new Trips, and an Archived Kid cannot be added to any Trip; restorable; existing Templates and Trips keep working and past Trips keep their Lines. An Item's scope (per Kid or shared) stays editable and affects Templates and future Trips only.
_Avoid_: Deleted, removed

**Line**:
One entry on a Trip's checklist: an Item, optionally for one Kid, with a quantity and a packed state. Packed means "this many are packed": raising a packed Line's quantity unpacks it; lowering it leaves it packed.
_Avoid_: Row, entry
