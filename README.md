# Banco Digital - Protótipo Mobile

Protótipo de interface mobile para aplicativo bancário, desenvolvido com React 19, TypeScript e Vite.

## Tecnologias

- React 19
- TypeScript
- Vite
- Styled Components
- React Icons

## Como executar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## Estrutura

- `src/App.tsx` - Componente principal (MobileBankApp)
- `src/components/` - Componentes da interface
  - `TopHeader.tsx` - Header com avatar, badge e ícones
  - `QuickActions.tsx` - Atalhos rápidos roláveis
  - `AccountCard.tsx` - Card de conta corrente
  - `CreditCardCard.tsx` - Card de cartão de crédito
  - `BottomNavigation.tsx` - Navegação inferior fixa

## Design

- Layout mobile-first (360px - 430px)
- Paleta de cores: Azul `#003BFF`, Laranja `#FF6200`, Cinza `#F1F2F4`
- Interface minimalista e acessível
- Sem sombras pesadas, cards limpos com bordas arredondadas

## Deploy

- **GitHub Pages:** https://jonathansqrslv.github.io/poupanca-inteligente/
- O deploy é automático via GitHub Actions (workflow em `.github/workflows/deploy.yml`) a cada push na branch `main`.
