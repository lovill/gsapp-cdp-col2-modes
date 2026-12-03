## REMOVED Requirements

### Requirement: Reading key for a new audience
**Reason**: The user wants the projected screen to show only the title and controls above the map, without the one-line reading key.
**Migration**: The normal view's legend still explains thread width and dashing. In presentation mode, the presenter explains them aloud.

## ADDED Requirements

### Requirement: Presentation strip shows the title only
Presentation mode SHALL show the page title in its strip and SHALL NOT show a reading key line explaining threads. The line under the title SHALL stay empty except while the auto-cycle shows its caption, and the chart SHALL NOT move when that caption appears or clears.

#### Scenario: No reading key
- **WHEN** presentation mode is shown and the auto-cycle is not running
- **THEN** the strip shows the title "CDP Col2 FA26: Modes of Design & Computation" and the controls
- **AND** no text explaining threads, thickness or dashing is on screen

#### Scenario: Caption still shown during the cycle
- **WHEN** the auto-cycle highlights student 10
- **THEN** the line under the title reads Routes of Least Resistance · student 10
- **AND** when the cycle stops, the line is empty again and no reading key returns

#### Scenario: Chart stays put
- **WHEN** the cycle caption appears or clears
- **THEN** the chart's position and size on screen do not change
