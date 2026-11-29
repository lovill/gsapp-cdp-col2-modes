# Spec Delta

## ADDED Requirements

### Requirement: Usage gradient on mode pills
Each mode pill's fill SHALL brighten with the number of students connected to it under the current rank filter. The mode with the most connections (across both columns) gets the brightest fill, and a mode with none gets the base fill. Both columns SHALL use the same scale. The mode label and count text SHALL keep at least 4.5 : 1 contrast at every fill level, in every palette.

#### Scenario: Busiest mode is brightest
- **WHEN** the rank filter is All and Enabling has 10 students, more than any other mode
- **THEN** Enabling has the brightest fill of all mode pills
- **AND** Critique, with 2 students, has a visibly darker fill than Enabling

#### Scenario: Shared scale across columns
- **WHEN** a design mode and a computation mode each have 5 students
- **THEN** their fills are equally far along their own column's dark-to-lit range

#### Scenario: Gradient follows the filter
- **WHEN** the user changes the rank filter from All to Primary
- **THEN** each mode's fill changes to reflect its rank-1 count, scaled to the busiest mode under Primary

#### Scenario: Unused mode
- **WHEN** a mode has no students under the current filter
- **THEN** it has the base (darkest) fill and keeps its dashed outline

#### Scenario: Legible at every level
- **WHEN** any mode pill is shown at its brightest fill
- **THEN** its label and count text meet 4.5 : 1 contrast against the fill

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

## MODIFIED Requirements

### Requirement: Mode counts
Each mode element SHALL show how many students connect to it under the current rank filter, and how many of those have it as their primary (rank 1) mode. The counts SHALL be shown as text. The relative usage is shown by the mode's fill, and there is no separate count bar.

#### Scenario: Count for a mostly secondary mode
- **WHEN** the rank filter is All and eight students list Generating, one of them at rank 1
- **THEN** the Generating element indicates 8 students in total and 1 as primary

#### Scenario: No count bar
- **WHEN** the view is displayed
- **THEN** mode pills show their label, their count text and their usage fill, and no bar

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
