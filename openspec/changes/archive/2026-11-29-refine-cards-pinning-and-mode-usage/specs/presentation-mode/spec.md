# Spec Delta

## MODIFIED Requirements

### Requirement: Brief card during the auto-cycle
While the auto-cycle highlights a student, presentation mode SHALL show that student's brief card, with their name and project brief, as a hover would, and SHALL move or remove it as the cycle advances or stops. In presentation mode at 1280×720, the brief text SHALL be at least 15px and the name at least 13px, and the card SHALL NOT cover either mode column.

#### Scenario: Cycle shows the brief
- **WHEN** the cycle highlights student 7
- **THEN** student 7's card, with "student 7" and its brief, is shown near its pill
- **AND** when the cycle moves to the next student, the card shows that student's name and brief instead

#### Scenario: Cycle stops
- **WHEN** the cycle is running and the presenter moves the pointer
- **THEN** the cycled student's card disappears along with its highlight

#### Scenario: Mode columns stay clear when projected
- **WHEN** presentation mode at 1280×720 shows the card for any student
- **THEN** the card does not overlap any design or computation mode pill
