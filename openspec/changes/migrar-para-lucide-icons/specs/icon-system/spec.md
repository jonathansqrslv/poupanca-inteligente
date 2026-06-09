## ADDED Requirements

### Requirement: All icons sourced from Lucide

The system SHALL use `lucide-react` as the single source for all UI icons across the application.

#### Scenario: All icon imports use lucide-react
- **WHEN** any component renders an icon
- **THEN** the icon SHALL be imported from `lucide-react` and NOT from `react-icons/fi`, `react-icons/gi`, or `react-icons/bs`

#### Scenario: Lucide is listed as a dependency
- **WHEN** `package.json` is inspected
- **THEN** `lucide-react` SHALL be listed in `dependencies` and `react-icons` MAY be removed if no longer referenced

### Requirement: Icon mapping consistency

Each existing icon SHALL be replaced by its Lucide equivalent according to the defined mapping.

#### Scenario: Feather icons map to Lucide equivalents
- **WHEN** a Feather icon (`FiXxx`) was previously used
- **THEN** the Lucide icon with the corresponding name (`Xxx`) SHALL replace it

#### Scenario: Non-Feather icons map to Lucide equivalents
- **WHEN** a non-Feather icon was previously used (`GiPiggyBank`, `BsBank`, `BsCreditCard`)
- **THEN** the icon SHALL be replaced by the matching Lucide icon: `PiggyBank`, `Landmark`, `CreditCard` respectively

### Requirement: Visual integrity preserved

The replacement SHALL NOT alter component layout, sizing, or behavior.

#### Scenario: Icon sizing is preserved
- **WHEN** a Lucide icon replaces a previous icon
- **THEN** the `svg` wrapper dimensions (width/height) SHALL remain unchanged from the original component styling

#### Scenario: No functional regression
- **WHEN** the application builds and renders
- **THEN** all icons SHALL render correctly without visual artifacts or console errors
- **THEN** the TypeScript build SHALL pass with zero errors
- **THEN** the ESLint check SHALL pass with zero warnings
