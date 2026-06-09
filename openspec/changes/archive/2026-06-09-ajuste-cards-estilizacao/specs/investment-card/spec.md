## ADDED Requirements

### Requirement: Investment card displays portfolio summary

The system SHALL render a card component titled "Investimentos" that displays the user's total investment portfolio value and a brief description.

#### Scenario: Investment card is visible on home screen
- **WHEN** the home screen loads
- **THEN** an "Investimentos" card SHALL be visible in the cards section alongside "Conta corrente" and "Cartão de crédito"

#### Scenario: Investment card shows portfolio value
- **WHEN** the user views the "Investimentos" card
- **THEN** the card SHALL display a portfolio label "Saldo total" and a value formatted as Brazilian currency (e.g., "R$ 52.300,00")

#### Scenario: Investment card has description text
- **WHEN** the user views the "Investimentos" card
- **THEN** the card SHALL display a description line below the value (e.g., "Seu portfolio diversificado")

### Requirement: Card follows consistent visual pattern

The InvestmentCard SHALL match the visual pattern of existing cards (AccountCard, CreditCardCard).

#### Scenario: Card matches existing layout
- **WHEN** the InvestmentCard is rendered
- **THEN** it SHALL have: white background, 24px border-radius, 28px padding, icon wrapper with title on the left, chevron icon on the right, and a content section below the header

#### Scenario: Card has fixed height
- **WHEN** the InvestmentCard is rendered
- **THEN** it SHALL have a fixed height of 220px

#### Scenario: Card has active tap feedback
- **WHEN** the user taps/presses the card
- **THEN** the card SHALL visually scale down to 0.98 of its original size

### Requirement: Card uses semibold font weight

All text elements within the InvestmentCard SHALL use font-weight 600 (semibold) instead of 700 (bold).

#### Scenario: Card title uses semibold
- **WHEN** the card title "Investimentos" is rendered
- **THEN** it SHALL have font-weight 600

#### Scenario: Card label uses semibold
- **WHEN** the label "Saldo total" is rendered
- **THEN** it SHALL have font-weight 600

#### Scenario: Card value uses semibold
- **WHEN** the portfolio value "R$ 52.300,00" is rendered
- **THEN** it SHALL have font-weight 700 changed to font-weight 600
