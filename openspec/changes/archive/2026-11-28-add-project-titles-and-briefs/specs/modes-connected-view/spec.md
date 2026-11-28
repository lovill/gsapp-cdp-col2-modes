# Spec Delta

## ADDED Requirements

### Requirement: Student pill shows project title and name
In the normal view, each student's pill SHALL show the project title as its main label and the student's name below it, smaller and less prominent, inside the same pill. A student with no project title SHALL show only their name, as the main label. Every title and name in the dataset SHALL fit inside its pill without clipping.

#### Scenario: Title and name
- **WHEN** the normal view shows student 10, whose project title is Routes of Least Resistance
- **THEN** its pill reads Routes of Least Resistance on the first line and student 10 on a smaller second line

#### Scenario: Missing title
- **WHEN** a student's `project title` is empty
- **THEN** the pill shows only the student's name, in the main label style

#### Scenario: Longest title fits
- **WHEN** the normal view shows the current dataset
- **THEN** Routes of Least Resistance, the longest title, fits inside its pill with clear space at both ends

### Requirement: Project brief card
When a student is highlighted by hover, keyboard focus or a pinned tap, the view SHALL show a card next to that student's pill that contains only the student's project brief. The card SHALL disappear when the highlight clears. No card SHALL appear for a student with an empty brief, or when a mode or a thread is highlighted. The card SHALL stay fully inside the visible chart area.

#### Scenario: Hover shows the brief
- **WHEN** the user hovers student 7
- **THEN** a card next to student 7's pill shows "A generative tool that teaches planners how future towers will steal light from existing parks." and nothing else

#### Scenario: Card follows the highlight
- **WHEN** the pointer moves from student 7 to empty space
- **THEN** the card disappears

#### Scenario: Keyboard and touch
- **WHEN** a user tabs to a student, or taps a student on a touch device
- **THEN** the same card as on hover is shown, and it stays until focus moves away or the pin is cleared

#### Scenario: No brief
- **WHEN** the user hovers a student whose `project brief` is empty
- **THEN** the student is highlighted as usual and no card appears

#### Scenario: Mode hover shows no card
- **WHEN** the user hovers a mode
- **THEN** no brief card is shown

### Requirement: Student accessible name includes the project
A student element's accessible name SHALL include the project title, the student's name and the project brief, then the student's modes on each side.

#### Scenario: Screen reader announcement
- **WHEN** a screen reader user focuses student 7
- **THEN** the announcement includes Shadow Zoning, student 7, the brief, and the design and computation modes with their ranks

## MODIFIED Requirements

### Requirement: Sort toggle for the student column
The view SHALL provide a toggle with two options, "by design" and "by computation", that orders the student column. Sorting by a side places students by their rank-1 mode on that side, following that column's order. Ties are ordered by the rank-weighted average position of all their modes on that side, then by project title, or by student name for a student with no title.

#### Scenario: Sort by design
- **WHEN** the user selects "by design"
- **THEN** students are grouped in the same top-to-bottom order as their rank-1 design modes in the design column

#### Scenario: Sort by computation
- **WHEN** the user selects "by computation"
- **THEN** students are grouped in the same top-to-bottom order as their rank-1 computation modes in the computation column

#### Scenario: Tie-break within a primary mode
- **WHEN** two students share Enabling as design mode 1, and one has Critique as design mode 2 while the other has no further design modes
- **THEN** in "by design" order the student with Critique sits closer to the questioning end than the other

#### Scenario: Full tie ordered by title
- **WHEN** two students have exactly the same design modes and ranks, with project titles Listening Stoops and Permit Pilot
- **THEN** in "by design" order Listening Stoops sits above Permit Pilot

#### Scenario: Default sort
- **WHEN** the page first loads
- **THEN** the student column is sorted "by design"

### Requirement: Hover highlights a thread
Hovering a thread SHALL highlight that thread, the student it belongs to and the mode it reaches, and SHALL show the project title, the student's name, the mode and the rank.

#### Scenario: Hover a single thread
- **WHEN** the user hovers the thread between student 1 and Simulating
- **THEN** that thread, student 1 and Simulating are emphasised
- **AND** a label indicates Impossible Gardens, student 1, Simulating, rank 3
