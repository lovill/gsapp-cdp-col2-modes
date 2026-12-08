## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Titled controls and legend in presentation mode
Presentation mode SHALL show the same controls as the normal view, each with its visible title ("Sort students", "Design modes", "Computation modes", "Show modes") shown under it, and the same legend for thread rank and the mode bar. They SHALL sit below the title row and above the chart, and the whole map SHALL still fit the screen with no scrolling.

#### Scenario: Titles and legend shown
- **WHEN** presentation mode is shown at 1280×720
- **THEN** the four control titles and the legend (rank 1, rank 2, rank 3 dashed, mode bar) are visible above the chart
- **AND** every student, mode and control is visible without scrolling

#### Scenario: One set of controls
- **WHEN** the presenter changes "Design modes" to "by connections" in presentation mode and exits
- **THEN** the normal view shows "Design modes" set to "by connections"
