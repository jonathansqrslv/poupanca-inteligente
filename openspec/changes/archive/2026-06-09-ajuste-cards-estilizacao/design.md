## Context

The prototype uses styled-components for all component styling, with a mobile-first layout (360px–430px). Card components currently sit inside `CardsContainer` in `App.tsx` with a `flex-direction: column` layout and `gap: 20px`. The two existing cards are `AccountCard` (Conta Corrente, min-height: 220px) and `CreditCardCard` (Cartão de Crédito, min-height: 160px). Both share a similar visual pattern (white card, rounded corners, icon + title header, chevron, content area, active scale-down effect).

Font weights currently use `font-weight: 700` (bold) on titles and values, and `font-weight: 600` on some labels. The goal is to harmonize all card text to `font-weight: 600` (semibold) for a cleaner, modern banking aesthetic.

## Goals / Non-Goals

**Goals:**
- Unify all card heights to a fixed 220px (height, not min-height) so the layout is visually balanced
- Create a new `InvestmentCard` component following the exact same visual pattern as `AccountCard` and `CreditCardCard`
- Replace all `font-weight: 700` with `font-weight: 600` across card components
- Register `InvestmentCard` in `App.tsx` within `CardsContainer`

**Non-Goals:**
- No behavioral changes to existing cards (no new interactions, no API calls)
- No data model changes — the card uses static placeholder content like existing cards
- No changes to `QuickActions`, `TopHeader`, or `BottomNavigation`
- No changes to global fonts or non-card text

## Decisions

1. **Fixed height vs min-height**: Switch from `min-height` to a fixed `height: 220px` on all cards. Since card content is short and static, fixed height creates a clean grid. If content overflows in the future, the card can be revisited.
2. **Shared card styling**: Rather than creating a shared base card component (which would add complexity for just 3 cards), each card keeps its own styled-components. The repetition is acceptable at this scale and makes each card independently modifiable later.
3. **Icon for InvestmentCard**: Use `FiTrendingUp` from `react-icons/fi` (Feather icons) — a line chart icon — as it is the most recognizable symbol for investments and matches the existing Feather icon set used in all other cards.
4. **Investment card content**: Show an account value ("R$ 52.300,00") and a description line ("Seu portfolio diversificado"), consistent with the AccountCard/CreditCardCard layout pattern.

## Risks / Trade-offs

- **Fixed height overflow**: If card content is ever dynamic or grows, `height: 220px` may clip text. Current content is short and static, so this risk is low. Mitigation: use `overflow: hidden` and revisit if cards become dynamic.
- **Standalone cards pattern**: Not extracting a shared base means 3x styled-code repetition. At this scale (3 cards) it's a reasonable trade-off for simplicity and independent iteration.
- **No responsive height**: On very narrow screens (< 360px) the fixed 220px may look tall relative to content. The prototype already constraints to 360px–430px, so this is acceptable.
