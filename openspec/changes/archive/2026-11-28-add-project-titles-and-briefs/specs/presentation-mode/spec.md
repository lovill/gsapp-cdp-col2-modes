# Spec Delta

## ADDED Requirements

### Requirement: Presentation pills show the project title only
In presentation mode, each student's pill SHALL show only the project title, on one line. A student with no project title SHALL show their name instead. All 25 students SHALL still fit the 16:9 screen with no scrolling.

#### Scenario: Title-only pill
- **WHEN** presentation mode shows student 10, whose project title is Routes of Least Resistance
- **THEN** its pill reads Routes of Least Resistance and does not show student 10

#### Scenario: Longest title fits
- **WHEN** presentation mode is shown at 1280×720 with the current dataset
- **THEN** Routes of Least Resistance fits inside its pill, and all students, modes and controls are visible without scrolling

### Requirement: Brief card during the auto-cycle
While the auto-cycle highlights a student, presentation mode SHALL show that student's project brief card, as a hover would, and SHALL move or remove it as the cycle advances or stops. In presentation mode the card's text SHALL be at least 15px at 1280×720.

#### Scenario: Cycle shows the brief
- **WHEN** the cycle highlights student 7
- **THEN** student 7's brief card is shown next to its pill
- **AND** when the cycle moves to the next student, the card shows that student's brief instead

#### Scenario: Cycle stops
- **WHEN** the cycle is running and the presenter moves the pointer
- **THEN** the cycled student's card disappears along with its highlight

## MODIFIED Requirements

### Requirement: Legible from across a room
In presentation mode at 1280×720, column titles SHALL be at least 22px tall, axis captions and mode labels at least 15px, and student pill labels (project titles) at least 13px. Every rank-3 thread SHALL be drawn at least 1px wide, with ranks still distinguishable by width. All text SHALL meet WCAG AA contrast (4.5 : 1) in both palettes.

#### Scenario: Sizes at 1280×720
- **WHEN** presentation mode is shown at 1280×720
- **THEN** "Modes of design" renders at 22px or larger and "Routes of Least Resistance" at 13px or larger

#### Scenario: Faint threads
- **WHEN** presentation mode is shown with the filter set to All
- **THEN** every rank-3 thread is at least 1px wide on screen
- **AND** rank-1 threads are visibly thicker than rank-2, and rank-2 than rank-3

#### Scenario: Tooltip
- **WHEN** the presenter hovers a thread in presentation mode
- **THEN** the tooltip text is at least 15px

### Requirement: Caption names the cycled student
While the auto-cycle highlights a student, presentation mode SHALL show a caption with the student's project title and name, so the audience can see whose project it is without hovering. For a student with no project title, the caption SHALL show only the name.

#### Scenario: Caption content
- **WHEN** the cycle highlights student 10
- **THEN** the caption reads Routes of Least Resistance · student 10

#### Scenario: Caption without a title
- **WHEN** the cycle highlights a student whose project title is empty
- **THEN** the caption shows only the student's name
