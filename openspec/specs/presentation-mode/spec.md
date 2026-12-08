# presentation-mode Specification

## Purpose

Shows the class map on a projector for an audience that is new to it: the whole map on one 16:9 screen, legible from across a lit room, controllable by a presenter who is talking, and readable on its own while nobody is touching it.

## Requirements

### Requirement: Enter presentation mode
The page SHALL provide a visible "Present" control that switches the view to presentation mode. Opening the page with the `#present` fragment SHALL start in presentation mode. Presentation mode SHALL keep the current student sort, both mode-column sorts and the rank filter.

#### Scenario: Present button
- **WHEN** the user activates the "Present" control
- **THEN** the view switches to presentation mode
- **AND** the address ends in `#present`

#### Scenario: Direct link
- **WHEN** the page is opened at `index.html#present`
- **THEN** the view starts in presentation mode, with no extra step

#### Scenario: State carries over
- **WHEN** the sort is "by computation" and the filter is Top 2, and the user enters presentation mode
- **THEN** presentation mode shows the students sorted by computation with Top 2 threads

#### Scenario: Mode sorts carry over
- **WHEN** the design column is sorted by connections and the user enters presentation mode
- **THEN** presentation mode shows the design column sorted by connections, with its "Design modes" toggle showing "by connections"

### Requirement: Leave presentation mode
Pressing Escape, or activating a visible "Exit" control, SHALL return to the normal view with the same sort and rank filter. Leaving SHALL remove the `#present` fragment. The normal view's appearance and behaviour SHALL be the same as if presentation mode had never been used.

#### Scenario: Escape
- **WHEN** the user presses Escape in presentation mode
- **THEN** the normal view is shown with the sort and filter that were active in presentation mode
- **AND** the address no longer ends in `#present`

#### Scenario: Back button
- **WHEN** the user entered presentation mode with the "Present" control and then uses the browser's back action
- **THEN** the normal view is shown

### Requirement: Whole map on one 16:9 screen
In presentation mode, every student, every mode, the column titles, the axis captions and the controls SHALL be visible at once, with no page scrolling, in a 16:9 window of 1280×720 CSS pixels or larger.

#### Scenario: 1280×720
- **WHEN** presentation mode is shown in a 1280×720 window
- **THEN** all 25 students, all 9 design modes and all 11 computation modes are fully visible
- **AND** the page has no vertical or horizontal scroll

#### Scenario: Larger screen
- **WHEN** presentation mode is shown in a 1920×1080 window
- **THEN** the map scales up to use the screen and everything stays visible without scrolling

### Requirement: Projection palette
Presentation mode SHALL use the light Day canopy palette from `DESIGN.md` by default. A visible "lights down" switch SHALL change presentation mode to the dark Night canopy palette and back. The normal view SHALL keep Night canopy regardless of this switch.

#### Scenario: Default palette
- **WHEN** the user enters presentation mode for the first time in a session
- **THEN** the map is shown on a light ground with the Day canopy colours

#### Scenario: Lights down
- **WHEN** the user activates the "lights down" switch
- **THEN** presentation mode shows the Night canopy colours
- **AND** activating it again returns to Day canopy

#### Scenario: Normal view unaffected
- **WHEN** the user switches lights down, then leaves presentation mode
- **THEN** the normal view is shown in Night canopy, as before

### Requirement: Legible from across a room
In presentation mode at 1280×720, column titles SHALL be at least 22px tall, axis captions and mode labels at least 15px, and student pill labels (project titles) at least 13px, except that a title too long for its pill may be set as small as 11px. Every rank-3 thread SHALL be drawn at least 1px wide and dashed, with ranks still distinguishable by width. Each mode's usage bar SHALL be at least 6px tall. All text SHALL meet WCAG AA contrast (4.5 : 1) in both palettes.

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

### Requirement: Presenter keyboard shortcuts
In presentation mode, the keys `1`, `2` and `3` SHALL set the rank filter to Primary, Top 2 and All, and `D` and `C` SHALL sort by design and by computation. Shortcuts SHALL update the visible controls to match. Key presses with Ctrl, Alt or Meta held SHALL be ignored. Shortcuts SHALL have no effect in the normal view.

#### Scenario: Building up the view
- **WHEN** the presenter presses `1`, then `3`
- **THEN** the map shows only primary threads, then all threads, with the same animations as the on-screen controls
- **AND** the rank filter control shows Primary, then All, as selected

#### Scenario: Sort by key
- **WHEN** the presenter presses `C`
- **THEN** the students re-sort by computation, animated as with the sort toggle

#### Scenario: Browser shortcuts untouched
- **WHEN** the presenter presses Ctrl+1 or Cmd+C
- **THEN** the view does not change

### Requirement: Cycled student's pill is featured
While the auto-cycle highlights a student, presentation mode SHALL feature that student's pill: its text bold and the pill drawn a little larger (about 10%) about its centre, so the audience can see whose project it is without hovering. No caption with the student's title and name SHALL appear on screen; it SHALL still be announced to screen readers.

#### Scenario: Featured pill
- **WHEN** the cycle highlights student 10
- **THEN** student 10's pill is bold and slightly larger than the others
- **AND** when the cycle moves on or stops, the pill returns to its normal size and weight

#### Scenario: No on-screen caption
- **WHEN** the cycle highlights student 10
- **THEN** no text naming the project title and student appears above the chart

### Requirement: Reduced motion
When the user prefers reduced motion, presentation mode SHALL still cycle highlights and apply shortcuts, but highlight changes and re-sorts SHALL happen without animated transitions.

#### Scenario: Reduced motion cycle
- **WHEN** reduced motion is preferred and the cycle moves to the next student
- **THEN** the highlight switches instantly, without a fade

### Requirement: Presentation pills show the project title only
In presentation mode, each student's pill SHALL show only the project title, on one line. A student with no project title SHALL show their name instead. All 25 students SHALL still fit the 16:9 screen with no scrolling.

#### Scenario: Title-only pill
- **WHEN** presentation mode shows student 10, whose project title is Routes of Least Resistance
- **THEN** its pill reads Routes of Least Resistance and does not show student 10

#### Scenario: Longest title fits
- **WHEN** presentation mode is shown at 1280×720 with the current dataset
- **THEN** Routes of Least Resistance fits inside its pill, and all students, modes and controls are visible without scrolling

#### Scenario: Title too long for the pill
- **WHEN** a project title is wider than its pill at the normal size
- **THEN** it is set smaller, not below 11px at 1280×720, and if it still does not fit it is cut with an ellipsis inside the pill
- **AND** that student's brief card names the full project title with the student's name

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

### Requirement: Presentation strip shows the title only
Presentation mode SHALL show the page title in its strip and SHALL NOT show a reading key line explaining threads, nor a caption line during the auto-cycle.

#### Scenario: No reading key
- **WHEN** presentation mode is shown and the auto-cycle is not running
- **THEN** the strip shows the title "CDP Col2 FA26: Modes of Design & Computation" and the controls
- **AND** no text explaining threads, thickness or dashing is on screen

#### Scenario: Chart stays put
- **WHEN** the auto-cycle starts, advances or stops
- **THEN** the chart's position and size on screen do not change

### Requirement: Titled controls and legend in presentation mode
Presentation mode SHALL show the same controls as the normal view, each with its visible title ("Sort students", "Design modes", "Computation modes", "Show modes") shown under it, and the same legend for thread rank and the mode bar. They SHALL sit below the title row and above the chart, and the whole map SHALL still fit the screen with no scrolling.

#### Scenario: Titles and legend shown
- **WHEN** presentation mode is shown at 1280×720
- **THEN** the four control titles and the legend (rank 1, rank 2, rank 3 dashed, mode bar) are visible above the chart
- **AND** every student, mode and control is visible without scrolling

#### Scenario: One set of controls
- **WHEN** the presenter changes "Design modes" to "by connections" in presentation mode and exits
- **THEN** the normal view shows "Design modes" set to "by connections"

### Requirement: Presenter starts and stops the auto-cycle
Presentation mode SHALL provide a button, and the `A` key, that starts the auto-cycle when stopped and stops it when running. The button SHALL read "Start auto-cycle" when stopped and "Stop auto-cycle" when running, with its pressed state matching. The cycle SHALL be stopped on entering presentation mode, SHALL never start on its own, and SHALL never run in the normal view. Starting while a highlight is pinned SHALL release the pin.

#### Scenario: Start
- **WHEN** the presenter presses "Start auto-cycle"
- **THEN** the first student in the current order is highlighted straight away, with its pill featured and its brief card
- **AND** the button reads "Stop auto-cycle"

#### Scenario: Rest on the full map after each cycle
- **WHEN** the cycle has highlighted the last student in the current order
- **THEN** no student is highlighted for 10 seconds, so every pill and thread shows at full strength with no brief card
- **AND** the cycle then starts again from the first student, unless it was stopped during the rest

#### Scenario: Stop
- **WHEN** the cycle is running and the presenter presses "Stop auto-cycle" or `A`
- **THEN** the cycle stops, its highlight, featured pill and brief card clear, and the button reads "Start auto-cycle"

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
