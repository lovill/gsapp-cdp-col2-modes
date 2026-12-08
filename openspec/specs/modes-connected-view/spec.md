# modes-connected-view Specification

## Purpose

An interactive "two lists, connected" diagram of the class: modes of design and modes of computation as outer columns, students in the middle, and ranked threads between them, used to read clusters, gaps and blends during class discussion.

## Requirements

### Requirement: Three-column layout
The view SHALL show three columns: modes of design on the left, students' projects in the middle, and modes of computation on the right, headed "Modes of design", "Projects" and "Modes of computation". Each student SHALL be connected by a thread to each of their design modes and computation modes.

#### Scenario: Initial render
- **WHEN** the page loads with a valid dataset
- **THEN** the left column lists all nine design modes, the middle column lists every student, and the right column lists all eleven computation modes
- **AND** every listed student-mode pair is drawn as a thread

#### Scenario: Column headers
- **WHEN** the view is displayed, on the page or in presentation mode
- **THEN** the middle column is headed "Projects", between "Modes of design" and "Modes of computation"

### Requirement: Mode columns follow the gradients
By default, the design column SHALL be ordered from questioning at the top to resolving at the bottom, and the computation column from direct at the top to ambient at the bottom. A column in this gradient order SHALL be labelled with its gradient ends. A column sorted by connections follows the mode-column sort requirement instead.

#### Scenario: Column ends
- **WHEN** the view is displayed with both mode columns in gradient order
- **THEN** Critique is the top design mode and Problem-solving the bottom one
- **AND** Low-tech / analog computation is the top computation mode and Sensing / capturing the bottom one
- **AND** the gradient end labels (questioning/resolving, direct/ambient) are visible

### Requirement: Thread weight encodes rank
Thread stroke width SHALL encode the rank of the mode for that student: rank 1 thickest, rank 2 medium, rank 3 thinnest. Rank 1 SHALL be at least twice as wide as rank 2. Rank 3 threads SHALL also be dashed, and ranks 1 and 2 solid. Highlighting SHALL keep each thread's width and dash. A legend SHALL explain the three line styles.

#### Scenario: Primary and tertiary threads
- **WHEN** a student has Infrastructural / tool-making as design mode 1 and Problem-solving as design mode 3
- **THEN** the thread to Infrastructural / tool-making is drawn thicker than the thread to Problem-solving
- **AND** the thread to Problem-solving is dashed and the thread to Infrastructural / tool-making is solid

#### Scenario: Highlight keeps the style
- **WHEN** the user hovers a student with a rank-3 mode
- **THEN** that thread is brightened and is still dashed and thinner than the student's rank-1 thread

#### Scenario: Legend
- **WHEN** the normal view is displayed
- **THEN** the legend shows a thick solid line for rank 1, a medium solid line for rank 2 and a thin dashed line for rank 3

### Requirement: Mode counts
Each mode element SHALL show how many students connect to it under the current rank filter, as a number after its usage bar. How many of those have it as their primary (rank 1) mode SHALL be shown by the solid part of the bar, and SHALL be included in the element's accessible name and tooltip.

#### Scenario: Count for a mostly secondary mode
- **WHEN** the rank filter is All and eight students list Generating, one of them at rank 1
- **THEN** the Generating element indicates 8 students in total and 1 as primary

#### Scenario: No count bar
- **WHEN** the view is displayed
- **THEN** mode pills show their label, their usage bar and their total, and their fill does not vary with usage

### Requirement: Sort toggle for the student column
The view SHALL provide a toggle with two options, "by design" and "by computation", that orders the student column. Sorting by a side places students by their rank-1 mode on that side, following that column's current top-to-bottom order. Ties are ordered by the rank-weighted average position of all their modes on that side, then by project title, or by student name for a student with no title.

#### Scenario: Sort by design
- **WHEN** the user selects "by design"
- **THEN** students are grouped in the same top-to-bottom order as their rank-1 design modes in the design column

#### Scenario: Sort by computation
- **WHEN** the user selects "by computation"
- **THEN** students are grouped in the same top-to-bottom order as their rank-1 computation modes in the computation column

#### Scenario: Tie-break within a primary mode
- **WHEN** two students share Infrastructural / tool-making as design mode 1, and one has Critique as design mode 2 while the other has no further design modes, with the design column in gradient order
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
- **WHEN** the user hovers student 20 (design: Infrastructural / tool-making, Advocacy / activist; computation: Generating)
- **THEN** student 20, its three threads, and Infrastructural / tool-making, Advocacy / activist and Generating are emphasised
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
Students and modes SHALL be focusable with the keyboard, and focusing one SHALL apply the same highlight as hovering it. Tapping an element on a touch device, or clicking it with a mouse, SHALL pin its highlight. Tapping or clicking the same element again, or empty space, SHALL clear the pin. In the normal view, pressing Escape SHALL also clear the pin. While a highlight is pinned, hover SHALL NOT replace it.

#### Scenario: Keyboard focus
- **WHEN** a user tabs to a mode element
- **THEN** the same highlight as hovering that mode is applied

#### Scenario: Tap on touch device
- **WHEN** a user taps a student, then taps empty space
- **THEN** the student's highlight is applied, then cleared

#### Scenario: Click to pin on the normal page
- **WHEN** a user clicks Mapping with a mouse in the normal view, then moves the pointer over other modes and threads
- **THEN** Mapping's highlight stays in place

#### Scenario: Unpin
- **WHEN** Mapping is pinned and the user clicks Mapping again, clicks empty space, or presses Escape in the normal view
- **THEN** the highlight is cleared and hover works again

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
When a student is highlighted by hover, keyboard focus or a pin, the view SHALL show a card near that student's pill containing the student's name and then their project brief, and nothing else. The card SHALL disappear when the highlight clears. No card SHALL appear for a student with an empty brief, or when only a mode or a thread is highlighted.

#### Scenario: Hover shows the brief
- **WHEN** the user hovers student 7
- **THEN** a card near student 7's pill shows "student 7" and then "A generative tool that teaches planners how future towers will steal light from existing parks.", and nothing else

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
- **WHEN** the user hovers a mode with nothing pinned
- **THEN** no brief card is shown

### Requirement: Student accessible name includes the project
A student element's accessible name SHALL include the project title, the student's name and the project brief, then the student's modes on each side.

#### Scenario: Screen reader announcement
- **WHEN** a screen reader user focuses student 7
- **THEN** the announcement includes Shadow Zoning, student 7, the brief, and the design and computation modes with their ranks

### Requirement: Briefs within a pinned highlight
While a highlight is pinned, hovering or keyboard-focusing a student that is part of the pinned highlight SHALL show that student's brief card without changing the pinned highlight. Hovering a student outside the pinned highlight SHALL change nothing. When the pointer or focus leaves, the card SHALL return to what the pin alone shows: the pinned student's card, or no card.

#### Scenario: Browse a pinned mode's students
- **WHEN** the user clicks Mapping to pin it, then hovers student 2
- **THEN** Mapping's highlight stays as it was
- **AND** student 2's brief card is shown

#### Scenario: Move between students
- **WHEN** Mapping is pinned and the pointer moves from student 2 to student 8
- **THEN** the card changes to student 8's, and the highlight still shows Mapping's connections

#### Scenario: Student outside the pin
- **WHEN** Mapping is pinned and the user hovers a student not connected to Mapping
- **THEN** nothing changes and no card is shown

#### Scenario: Leaving a student
- **WHEN** Mapping is pinned and the pointer leaves student 2 for empty space
- **THEN** the card disappears and Mapping stays pinned

#### Scenario: Keyboard
- **WHEN** Mapping is pinned and the user tabs to student 2
- **THEN** student 2's card is shown and Mapping's highlight is unchanged

### Requirement: Brief card placement
The brief card SHALL sit next to the student's pill in the space between the two mode columns, below the pill or above it when there is no room below. It SHALL NOT cover any part of either mode column, SHALL stay fully inside the visible chart area, and MAY cover other students and threads.

#### Scenario: Mode columns stay clear
- **WHEN** the card is shown for any student, at the top, middle or bottom of the column, in a window 1000px wide or wider
- **THEN** no part of the card overlaps a design mode pill or a computation mode pill

#### Scenario: Near the bottom
- **WHEN** the card is shown for the last student in the column and there is no room below its pill
- **THEN** the card is shown above the pill instead, still fully visible

### Requirement: Usage bar on mode pills
Each mode pill SHALL show a horizontal bar whose length is proportional to the number of students connected to it under the current rank filter. Both columns SHALL use one scale, on which the busiest mode fills the full track. The part of the bar for students with this mode at rank 1 SHALL be drawn solid, and the rest lighter. A mode with no students SHALL show only the empty track. The bar SHALL animate when the filter changes, unless reduced motion is requested.

#### Scenario: Busiest mode fills the track
- **WHEN** the rank filter is All and Infrastructural / tool-making has 10 students, more than any other mode
- **THEN** Infrastructural / tool-making's bar fills its whole track
- **AND** Critique's bar, with 2 students, is one fifth as long

#### Scenario: Shared scale across columns
- **WHEN** a design mode and a computation mode each have 5 students
- **THEN** their bars are the same length

#### Scenario: Primary part
- **WHEN** the rank filter is All and Generating has 8 students, 1 of them at rank 1
- **THEN** the solid part of Generating's bar is one eighth of the bar's length, and the rest is drawn lighter

#### Scenario: Bar follows the filter
- **WHEN** the user changes the rank filter from All to Primary
- **THEN** each bar changes to its mode's rank-1 count, scaled to the busiest mode under Primary, with a transition

#### Scenario: Unused mode
- **WHEN** a mode has no students under the current filter
- **THEN** it shows only the empty track and keeps its dashed outline

#### Scenario: Legible bars and labels
- **WHEN** any mode pill is shown in either palette
- **THEN** its label and count text meet 4.5 : 1 contrast against the pill fill, and the solid bar meets 3 : 1

### Requirement: Page title
The page SHALL be titled "CDP Col2 FA26: Modes of Design & Computation". The same title SHALL be the page heading, the browser tab title and the title in presentation mode. The masthead SHALL show the title alone, with no subtitle or lede under it.

#### Scenario: Page heading
- **WHEN** the page loads
- **THEN** the heading reads "CDP Col2 FA26: Modes of Design & Computation"
- **AND** no subtitle or lede paragraph appears between the heading and the controls

#### Scenario: Browser tab
- **WHEN** the page is open in a browser tab
- **THEN** the tab title is "CDP Col2 FA26: Modes of Design & Computation"

#### Scenario: Presentation mode
- **WHEN** presentation mode is shown at 1280×720
- **THEN** the strip shows "CDP Col2 FA26: Modes of Design & Computation" in full, on one line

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
