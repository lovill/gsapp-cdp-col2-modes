# modes-connected-view Specification

## Purpose

An interactive "two lists, connected" diagram of the class: modes of design and modes of computation as outer columns, students in the middle, and ranked threads between them, used to read clusters, gaps and blends during class discussion.

## Requirements

### Requirement: Three-column layout
The view SHALL show three columns: modes of design on the left, students in the middle, and modes of computation on the right. Each student SHALL be connected by a thread to each of their design modes and computation modes.

#### Scenario: Initial render
- **WHEN** the page loads with a valid dataset
- **THEN** the left column lists all nine design modes, the middle column lists every student, and the right column lists all ten computation modes
- **AND** every listed student-mode pair is drawn as a thread

### Requirement: Mode columns follow the gradients
The design column SHALL be ordered from questioning at the top to resolving at the bottom. The computation column SHALL be ordered from direct at the top to ambient at the bottom. Each column SHALL be labelled with its gradient ends.

#### Scenario: Column ends
- **WHEN** the view is displayed
- **THEN** Critique is the top design mode and Problem-solving the bottom one
- **AND** Analog is the top computation mode and Sensing the bottom one
- **AND** the gradient end labels (questioning/resolving, direct/ambient) are visible

### Requirement: Thread weight encodes rank
Thread stroke width SHALL encode the rank of the mode for that student: rank 1 thickest, rank 2 medium, rank 3 thinnest. A legend SHALL explain the three weights.

#### Scenario: Primary and tertiary threads
- **WHEN** a student has Enabling as design mode 1 and Problem-solving as design mode 3
- **THEN** the thread to Enabling is drawn thicker than the thread to Problem-solving

### Requirement: Mode counts
Each mode element SHALL show how many students connect to it under the current rank filter, and how many of those have it as their primary (rank 1) mode.

#### Scenario: Count for a mostly secondary mode
- **WHEN** the rank filter is All and eight students list Generating, one of them at rank 1
- **THEN** the Generating element indicates 8 students in total and 1 as primary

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

### Requirement: Sort changes are animated
When the sort changes, students and their threads SHALL move smoothly to their new positions, so a viewer can follow an individual student.

#### Scenario: Toggling sort
- **WHEN** the user switches from "by design" to "by computation"
- **THEN** student elements transition from their old to their new vertical positions, with their threads following, instead of jumping

### Requirement: Rank filter
The view SHALL provide a rank filter with the options Primary, Top 2 and All. The filter limits the threads shown, and the counts, to modes ranked at or above the selected level. The default SHALL be All.

#### Scenario: Primary only
- **WHEN** the user selects Primary
- **THEN** only rank-1 threads are drawn and mode counts reflect rank-1 connections only

#### Scenario: Top 2
- **WHEN** the user selects Top 2
- **THEN** rank-1 and rank-2 threads are drawn and rank-3 threads are hidden

#### Scenario: Sort is independent of the filter
- **WHEN** the rank filter changes
- **THEN** the student order does not change

### Requirement: Hover highlights a student's connections
Hovering a student SHALL highlight that student, all of their visible threads and the modes those threads reach, and SHALL fade all other elements and threads.

#### Scenario: Hover a student
- **WHEN** the user hovers student 20 (design: Enabling, Advocacy / activist; computation: Generating)
- **THEN** student 20, its three threads, and Enabling, Advocacy / activist and Generating are emphasised
- **AND** all other students, modes and threads are faded

### Requirement: Hover highlights a mode's connections
Hovering a mode SHALL highlight that mode, every student connected to it under the current filter, those threads, and those students' visible threads to modes in the opposite column. Rank weights SHALL be kept on highlighted threads.

#### Scenario: Hover a computation mode
- **WHEN** the user hovers Mapping with the rank filter set to Primary
- **THEN** Mapping, the students with Mapping as computation mode 1, and their threads to Mapping are emphasised
- **AND** those students' rank-1 design threads and design modes are also emphasised
- **AND** everything else is faded

#### Scenario: Mode with no students
- **WHEN** the user hovers a mode with zero connections under the current filter
- **THEN** only that mode is emphasised and all other elements are faded

### Requirement: Hover highlights a thread
Hovering a thread SHALL highlight that thread, the student it belongs to and the mode it reaches, and SHALL show the project title, the student's name, the mode and the rank.

#### Scenario: Hover a single thread
- **WHEN** the user hovers the thread between student 1 and Simulating
- **THEN** that thread, student 1 and Simulating are emphasised
- **AND** a label indicates Impossible Gardens, student 1, Simulating, rank 3

### Requirement: Highlight clears on leave
When the pointer leaves a hovered element, the view SHALL return to its unhighlighted state.

#### Scenario: Pointer leaves
- **WHEN** the pointer moves from a hovered element to empty space
- **THEN** all elements and threads return to their normal appearance

### Requirement: Touch and keyboard access to highlighting
Students and modes SHALL be focusable with the keyboard, and focusing one SHALL apply the same highlight as hovering it. On touch devices, tapping an element SHALL toggle its highlight.

#### Scenario: Keyboard focus
- **WHEN** a user tabs to a mode element
- **THEN** the same highlight as hovering that mode is applied

#### Scenario: Tap on touch device
- **WHEN** a user taps a student, then taps empty space
- **THEN** the student's highlight is applied, then cleared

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
