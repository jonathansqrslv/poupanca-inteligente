## 1. Update Existing Card Typography

- [x] 1.1 Replace `font-weight: 700` with `font-weight: 600` in `AccountCard.tsx` — title, balance label, and balance value
- [x] 1.2 Replace `font-weight: 700` with `font-weight: 600` in `CreditCardCard.tsx` — title and description (already 600)
- [x] 1.3 Replace `font-weight: 700` with `font-weight: 600` in `App.tsx` — section title "Meu banco"

## 2. Standardize Card Heights

- [x] 2.1 Change `AccountCard.tsx` from `min-height: 220px` to `height: 220px`
- [x] 2.2 Change `CreditCardCard.tsx` from `min-height: 160px` to `height: 220px`

## 3. Create InvestmentCard Component

- [x] 3.1 Create `src/components/InvestmentCard.tsx` with styled-components following the same visual pattern (white background, 24px border-radius, 28px padding, icon + title header with chevron, content section)
- [x] 3.2 Use `FiTrendingUp` as the card icon, title "Investimentos", label "Saldo total", value "R$ 52.300,00", and description "Seu portfolio diversificado"
- [x] 3.3 Apply fixed height 220px and semibold font weight (600) to all text elements
- [x] 3.4 Export the component as default

## 4. Register InvestmentCard in App.tsx

- [x] 4.1 Import `InvestmentCard` from `./components/InvestmentCard`
- [x] 4.2 Add `<InvestmentCard />` inside `CardsContainer` after `CreditCardCard`

## 5. Verify Build

- [x] 5.1 Run `npm run build` (tsc + vite build) and confirm zero errors
- [x] 5.2 Run `npm run lint` and confirm no new warnings
