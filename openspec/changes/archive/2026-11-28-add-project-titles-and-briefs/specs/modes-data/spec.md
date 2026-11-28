# Spec Delta

## MODIFIED Requirements

### Requirement: CSV column format
The dataset SHALL have one row per student with the columns `student`, `project title`, `project brief`, `design mode 1`, `design mode 2`, `design mode 3`, `computation mode 1`, `computation mode 2`, `computation mode 3`. `student` is the student's name. Mode cells MAY be empty. The number in a mode column's name is the mode's rank, where 1 is the student's primary mode. `project title` and `project brief` MAY be empty, and a dataset without those two columns SHALL still load. A field containing a comma SHALL be read correctly when enclosed in double quotes.

#### Scenario: Student with a single mode on each side
- **WHEN** a row has only `design mode 1` and `computation mode 1` filled
- **THEN** the student is connected to exactly one design mode at rank 1 and one computation mode at rank 1

#### Scenario: Student with three modes on a side
- **WHEN** a row has `computation mode 1`, `2` and `3` filled
- **THEN** the student is connected to three computation modes with ranks 1, 2 and 3 respectively

#### Scenario: Blank trailing lines
- **WHEN** the CSV ends with empty lines
- **THEN** no empty student is created

#### Scenario: Project title and brief
- **WHEN** a row has `student` set to `student 7`, `project title` set to `Shadow Zoning` and a one-sentence `project brief`
- **THEN** the student's name is student 7, the project title is Shadow Zoning, and the brief is that sentence, all with surrounding whitespace trimmed

#### Scenario: Brief containing a comma
- **WHEN** a `project brief` cell is written as `"Maps, stories and sensors for one block."` in double quotes
- **THEN** the brief is read as `Maps, stories and sensors for one block.` and the mode columns after it are read as normal

#### Scenario: Older CSV without project columns
- **WHEN** the CSV has no `project title` or `project brief` column
- **THEN** every student loads with an empty title and brief, and no data warning is shown for the missing columns
