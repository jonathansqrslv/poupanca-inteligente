## Why

The prototype currently has cards with inconsistent heights (AccountCard at 220px, CreditCardCard at 160px), creating visual imbalance on the home screen. Additionally, the interface needs an "Investimentos" (Investments) card to reflect a common banking feature. Font weights across card text elements also need harmonization from bold to semibold for a more refined, modern banking UI.

## What Changes

- Standardize all card heights to a fixed 220px, matching the AccountCard (Conta Corrente) as the reference
- Add a new "Investimentos" card component following the same visual pattern as existing cards
- Replace all `font-weight: 700` (bold) occurrences with `font-weight: 600` (semibold) across card components
- Register the new card in `App.tsx` alongside existing cards in `CardsContainer`

## Capabilities

### New Capabilities
- `investment-card`: Display a summary of the user's investments portfolio with current value and a brief description, following the same card pattern (icon, title, chevron, content area)

### Modified Capabilities
<!-- No existing capabilities are affected at the spec level — this is a purely presentational change. -->

## Impact

- **Affected components**: `AccountCard.tsx`, `CreditCardCard.tsx`, and new `InvestmentCard.tsx`
- **App entry point**: `App.tsx` (import and render the new card)
- **Typographic change**: `font-weight: 700` → `font-weight: 600` in all styled-components that render card text (titles, labels, values, descriptions)
- No API, dependency, or data model changes
