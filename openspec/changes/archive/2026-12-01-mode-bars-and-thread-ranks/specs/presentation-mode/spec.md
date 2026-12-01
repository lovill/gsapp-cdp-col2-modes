# Spec Delta

## MODIFIED Requirements

### Requirement: Reading key for a new audience
Presentation mode SHALL show the page title and a one-line reading key that explains, without a presenter, what a thread means and what its thickness and dashing mean.

#### Scenario: Key visible
- **WHEN** presentation mode is shown
- **THEN** a single line on screen states that each thread links a student to a mode they chose, that thicker threads are ranked higher, and that dashed threads are third choices

### Requirement: Legible from across a room
In presentation mode at 1280×720, column titles SHALL be at least 22px tall, axis captions and mode labels at least 15px, and student pill labels (project titles) at least 13px. Every rank-3 thread SHALL be drawn at least 1px wide and dashed, with ranks still distinguishable by width. Each mode's usage bar SHALL be at least 6px tall. All text SHALL meet WCAG AA contrast (4.5 : 1) in both palettes.

#### Scenario: Sizes at 1280×720
- **WHEN** presentation mode is shown at 1280×720
- **THEN** "Modes of design" renders at 22px or larger and "Routes of Least Resistance" at 13px or larger

#### Scenario: Faint threads
- **WHEN** presentation mode is shown with the filter set to All
- **THEN** every rank-3 thread is at least 1px wide on screen and dashed
- **AND** rank-1 threads are visibly thicker than rank-2, and rank-2 than rank-3

#### Scenario: Tooltip
- **WHEN** the presenter hovers a thread in presentation mode
- **THEN** the tooltip text is at least 15px

#### Scenario: Bars from the back row
- **WHEN** presentation mode is shown at 1280×720
- **THEN** every mode's usage bar is at least 6px tall on screen
