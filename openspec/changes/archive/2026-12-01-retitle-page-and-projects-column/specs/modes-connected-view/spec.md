# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Three-column layout
The view SHALL show three columns: modes of design on the left, students' projects in the middle, and modes of computation on the right, headed "Modes of design", "Projects" and "Modes of computation". Each student SHALL be connected by a thread to each of their design modes and computation modes.

#### Scenario: Initial render
- **WHEN** the page loads with a valid dataset
- **THEN** the left column lists all nine design modes, the middle column lists every student, and the right column lists all ten computation modes
- **AND** every listed student-mode pair is drawn as a thread

#### Scenario: Column headers
- **WHEN** the view is displayed, on the page or in presentation mode
- **THEN** the middle column is headed "Projects", between "Modes of design" and "Modes of computation"
