## REMOVED Requirements

### Requirement: Idle auto-cycle
**Reason**: Starting on idle and stopping on any input made the cycle stop after the first student whenever the pointer rested over the chart, and gave the presenter no direct control.
**Migration**: The presenter starts the cycle with the "Start auto-cycle" button or `A`; see "Presenter starts and stops the auto-cycle" and "Auto-cycle runs until stopped".

### Requirement: Cycle can be turned off and held
**Reason**: With no idle start there is nothing to turn off in advance; the button now starts and stops the cycle directly.
**Migration**: Use "Stop auto-cycle" or `A` to stop it. A pinned highlight holds because the cycle no longer starts on its own.

## ADDED Requirements

### Requirement: Presenter starts and stops the auto-cycle
Presentation mode SHALL provide a button, and the `A` key, that starts the auto-cycle when stopped and stops it when running. The button SHALL read "Start auto-cycle" when stopped and "Stop auto-cycle" when running, with its pressed state matching. The cycle SHALL be stopped on entering presentation mode, SHALL never start on its own, and SHALL never run in the normal view. Starting while a highlight is pinned SHALL release the pin.

#### Scenario: Start
- **WHEN** the presenter presses "Start auto-cycle"
- **THEN** the first student in the current order is highlighted straight away, with its caption and brief card
- **AND** the button reads "Stop auto-cycle"

#### Scenario: Stop
- **WHEN** the cycle is running and the presenter presses "Stop auto-cycle" or `A`
- **THEN** the cycle stops, its highlight, caption and brief card clear, and the button reads "Start auto-cycle"

#### Scenario: No idle start
- **WHEN** presentation mode is left with no input for 60 seconds
- **THEN** no student is highlighted by the cycle

#### Scenario: Start while pinned
- **WHEN** student 7 is pinned and the presenter presses "Start auto-cycle"
- **THEN** the pin is released and the cycle starts from the first student

### Requirement: Auto-cycle runs until stopped
While running, the cycle SHALL highlight each student in the current order for about 5 seconds, wrapping after the last, under the current filter. Pointer movement, hovering and keys other than `A` and Escape SHALL NOT stop it or change its highlight. A click or tap on the chart SHALL stop it and then act as usual. Changing the sort, a mode sort or the filter SHALL keep it running in the new order.

#### Scenario: Keeps going under the mouse
- **WHEN** the cycle is running and the presenter rests or moves the pointer over the chart, including over other students
- **THEN** the cycle keeps moving to the next student every 5 seconds and the highlight stays on the cycled student

#### Scenario: Click on the chart takes over
- **WHEN** the cycle is running and the presenter clicks student 12
- **THEN** the cycle stops and student 12's highlight is pinned

#### Scenario: Follows the current view
- **WHEN** the sort is "by computation" and the filter is Primary while the cycle runs
- **THEN** students are visited in the by-computation order, and each highlight shows only primary threads

#### Scenario: View change while running
- **WHEN** the cycle is running and the presenter presses `1` or changes "Design modes" to "by connections"
- **THEN** the cycle keeps running and the current student stays highlighted under the new view

## MODIFIED Requirements

### Requirement: Brief card during the auto-cycle
While the auto-cycle highlights a student, presentation mode SHALL show that student's brief card, with their name and project brief, as a hover would, and SHALL move or remove it as the cycle advances or stops. In presentation mode at 1280×720, the brief text SHALL be at least 15px and the name at least 13px, and the card SHALL NOT cover either mode column.

#### Scenario: Cycle shows the brief
- **WHEN** the cycle highlights student 7
- **THEN** student 7's card, with "student 7" and its brief, is shown near its pill
- **AND** when the cycle moves to the next student, the card shows that student's name and brief instead

#### Scenario: Cycle stops
- **WHEN** the cycle is running and the presenter presses "Stop auto-cycle"
- **THEN** the cycled student's card disappears along with its highlight

#### Scenario: Mode columns stay clear when projected
- **WHEN** presentation mode at 1280×720 shows the card for any student
- **THEN** the card does not overlap any design or computation mode pill
