# Spec Delta

## ADDED Requirements

### Requirement: Usage bar on mode pills
Each mode pill SHALL show a horizontal bar whose length is proportional to the number of students connected to it under the current rank filter. Both columns SHALL use one scale, on which the busiest mode fills the full track. The part of the bar for students with this mode at rank 1 SHALL be drawn solid, and the rest lighter. A mode with no students SHALL show only the empty track. The bar SHALL animate when the filter changes, unless reduced motion is requested.

#### Scenario: Busiest mode fills the track
- **WHEN** the rank filter is All and Enabling has 10 students, more than any other mode
- **THEN** Enabling's bar fills its whole track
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

## MODIFIED Requirements

### Requirement: Thread weight encodes rank
Thread stroke width SHALL encode the rank of the mode for that student: rank 1 thickest, rank 2 medium, rank 3 thinnest. Rank 1 SHALL be at least twice as wide as rank 2. Rank 3 threads SHALL also be dashed, and ranks 1 and 2 solid. Highlighting SHALL keep each thread's width and dash. A legend SHALL explain the three line styles.

#### Scenario: Primary and tertiary threads
- **WHEN** a student has Enabling as design mode 1 and Problem-solving as design mode 3
- **THEN** the thread to Enabling is drawn thicker than the thread to Problem-solving
- **AND** the thread to Problem-solving is dashed and the thread to Enabling is solid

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

## REMOVED Requirements

### Requirement: Usage gradient on mode pills
**Reason**: The fill can only move about 40% toward the stroke colour while keeping AA label contrast, so modes with 4–6 students look the same, especially on the projector.
**Migration**: Usage is shown by the new "Usage bar on mode pills" requirement. Pill fills go back to one flat colour per side.
