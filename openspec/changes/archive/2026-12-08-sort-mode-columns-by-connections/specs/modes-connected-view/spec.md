## MODIFIED Requirements

### Requirement: Mode columns follow the gradients
By default, the design column SHALL be ordered from questioning at the top to resolving at the bottom, and the computation column from direct at the top to ambient at the bottom. A column in this gradient order SHALL be labelled with its gradient ends. A column sorted by connections follows the mode-column sort requirement instead.

#### Scenario: Column ends
- **WHEN** the view is displayed with both mode columns in gradient order
- **THEN** Critique is the top design mode and Problem-solving the bottom one
- **AND** Analog is the top computation mode and Sensing the bottom one
- **AND** the gradient end labels (questioning/resolving, direct/ambient) are visible

### Requirement: Sort toggle for the student column
The view SHALL provide a toggle with two options, "by design" and "by computation", that orders the student column. Sorting by a side places students by their rank-1 mode on that side, following that column's current top-to-bottom order. Ties are ordered by the rank-weighted average position of all their modes on that side, then by project title, or by student name for a student with no title.

#### Scenario: Sort by design
- **WHEN** the user selects "by design"
- **THEN** students are grouped in the same top-to-bottom order as their rank-1 design modes in the design column

#### Scenario: Sort by computation
- **WHEN** the user selects "by computation"
- **THEN** students are grouped in the same top-to-bottom order as their rank-1 computation modes in the computation column

#### Scenario: Tie-break within a primary mode
- **WHEN** two students share Enabling as design mode 1, and one has Critique as design mode 2 while the other has no further design modes, with the design column in gradient order
- **THEN** in "by design" order the student with Critique sits closer to the questioning end than the other

#### Scenario: Full tie ordered by title
- **WHEN** two students have exactly the same design modes and ranks, with project titles Listening Stoops and Permit Pilot
- **THEN** in "by design" order Listening Stoops sits above Permit Pilot

#### Scenario: Default sort
- **WHEN** the page first loads
- **THEN** the student column is sorted "by design"

#### Scenario: Following a column sorted by connections
- **WHEN** the students are sorted "by design" and the user sorts the design column by connections
- **THEN** the students regroup so that those whose rank-1 design mode is the most connected sit at the top, with their threads following

## ADDED Requirements

### Requirement: Sort toggles for the mode columns
The view SHALL give each mode column its own toggle, "gradient" or "by connections", defaulting to "gradient". "By connections" SHALL order that column by the mode's count under the current rank filter, highest at the top, breaking ties by primary count, then by gradient order. Its end labels SHALL read "most connected" and "fewest". Reorders SHALL animate, unless reduced motion is requested.

#### Scenario: Sort design by connections
- **WHEN** the rank filter is All and the user sets the design column to "by connections"
- **THEN** the design mode with the most students is at the top and the one with the fewest at the bottom
- **AND** the design column's end labels read "↑ most connected" and "↓ fewest"
- **AND** the computation column keeps its gradient order and labels

#### Scenario: Columns are independent
- **WHEN** the design column is "by connections" and the computation column is "gradient"
- **THEN** only the design column is reordered

#### Scenario: Tie between modes
- **WHEN** two modes in a sorted column each have 4 students, one with 2 as primary and the other with 1
- **THEN** the mode with 2 primary students sits above the other
- **AND** if their primary counts are also equal, they keep their gradient order relative to each other

#### Scenario: Filter re-sorts a sorted column
- **WHEN** the computation column is "by connections" and the user changes the rank filter from All to Primary
- **THEN** the computation column reorders by its rank-1 counts, so its order matches the bar lengths

#### Scenario: Back to gradient
- **WHEN** the user sets a sorted column back to "gradient"
- **THEN** its modes return to their gradient order and its gradient end labels return

#### Scenario: Animated reorder
- **WHEN** a mode column is reordered
- **THEN** its mode pills move from their old to their new positions, with their threads following, instead of jumping
