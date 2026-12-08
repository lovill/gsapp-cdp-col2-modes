# modes-data Specification

## Purpose

Defines how the student modes dataset is read, which mode names are valid, and how ranked modes and data errors are interpreted, so the visualization can be driven by an editable CSV file.

## Requirements

### Requirement: Dataset is loaded from the repository CSV at runtime
The system SHALL read student data from `data/design-comp-modes-data-normalized.csv` each time the page loads, so edits to the file appear on the next load without changing code.

#### Scenario: Edited CSV is reflected on reload
- **WHEN** a student's mode in `data/design-comp-modes-data-normalized.csv` is changed and the published page is reloaded
- **THEN** the visualization shows the student's updated mode

#### Scenario: CSV cannot be fetched
- **WHEN** the page loads and `data/design-comp-modes-data-normalized.csv` cannot be retrieved
- **THEN** the page shows an error message stating that the data could not be loaded, instead of an empty diagram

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

### Requirement: Canonical ordered mode lists
The system SHALL use fixed, ordered lists of modes taken from the workshop: nine modes of design ordered from resolving to questioning, and eleven modes of computation ordered from direct to ambient. Every mode in the lists SHALL appear in the visualization even if no student uses it.

#### Scenario: Design mode order
- **WHEN** the design modes are listed
- **THEN** they are, from resolving to questioning: Problem-solving, Infrastructural / tool-making, Informational / educational, Investigative / evidentiary, Participatory, Experiential / poetic, Advocacy / activist, Speculative, Critique

#### Scenario: Computation mode order
- **WHEN** the computation modes are listed
- **THEN** they are, from direct to ambient: Low-tech / analog computation, Tool-making / automating, Fabricating / materialising, Mapping / analysing, Data analysis, Data visualization, Simulating / world-building, Generating / predicting, Archiving / recording, Networking / platforming, Sensing / capturing

#### Scenario: Unused mode
- **WHEN** no student lists a given mode at any rank
- **THEN** that mode still appears in its column, marked as having zero students

### Requirement: Mode name matching
Mode names in the CSV SHALL be matched to the canonical lists exactly after trimming surrounding whitespace.

#### Scenario: Surrounding whitespace
- **WHEN** a cell contains ` Mapping ` with leading or trailing spaces
- **THEN** it is matched to the Mapping mode

### Requirement: Invalid data is reported visibly
The system SHALL show a visible warning listing every unrecognised mode name, with the student and column it came from. It SHALL skip that cell without dropping the rest of the student's data.

#### Scenario: Misspelled mode
- **WHEN** a row contains `Mappping` in `computation mode 2`
- **THEN** the page displays a warning naming the student, the column and the value `Mappping`
- **AND** the student's other valid modes are still drawn

#### Scenario: Valid dataset
- **WHEN** every mode name in the CSV matches a canonical mode
- **THEN** no data warning is shown

### Requirement: Duplicate mode within a side
If a student lists the same mode more than once on one side, the system SHALL keep only its highest-ranked occurrence and report the duplicate in the data warning.

#### Scenario: Same mode at rank 1 and rank 3
- **WHEN** a student lists Infrastructural / tool-making as both `design mode 1` and `design mode 3`
- **THEN** the student has a single rank-1 connection to Infrastructural / tool-making
- **AND** the data warning mentions the duplicate
