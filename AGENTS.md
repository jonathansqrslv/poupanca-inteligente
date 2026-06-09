# AGENTS.md

> Repository guidance for OpenCode sessions.

## Project Context

- **Path**: `/Users/jonathan/Desktop/itau-tmp/prototipo`
- **Status**: Prototype mobile banking app UI
- **Domain**: React + TypeScript mobile-first UI prototype

## Getting Started

- **Dev server**: `npm run dev`
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Preview**: `npm run preview`

## Architecture

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Styled-components
- **Icons**: react-icons
- **Entrypoint**: `src/main.tsx`
- **Package manager**: npm
- **Structure**: Single package, components in `src/components/`

## Key Components

- `MobileBankApp` - Main container (App.tsx)
- `TopHeader` - Blue header with avatar, badge, icons
- `QuickActions` - Horizontal scrollable action cards
- `AccountCard` - Current account balance card
- `CreditCardCard` - Credit card info card
- `BottomNavigation` - Fixed bottom nav with active state

## Conventions & Quirks

- Mobile-first design, responsive 360px-430px
- Color palette: Blue `#003BFF`, Orange `#FF6200`, Gray `#F1F2F4`
- No external API calls - pure UI prototype
- Styled-components for all component styling
- `index.css` contains global reset and mobile container styles
