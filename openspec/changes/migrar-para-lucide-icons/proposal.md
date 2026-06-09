## Why

O protótipo atualmente utiliza ícones de três bibliotecas diferentes (Feather via `react-icons/fi`, Game Icons via `react-icons/gi`, e Bootstrap via `react-icons/bs`), resultando em inconsistência visual, manutenção fragmentada e bundle maior que o necessário. A migração para o Lucide (https://lucide.dev/) — sucessor moderno do Feather — unifica todo o sistema de ícones em uma única biblioteca ativa, com melhor tree-shaking, design consistente e comunidade ativa.

## What Changes

- Remover importações de `react-icons/fi`, `react-icons/gi` e `react-icons/bs` em todos os componentes
- Instalar `lucide-react` como nova dependência
- Substituir cada ícone importado pelo equivalente do Lucide conforme tabela de mapeamento
- Manter a estrutura e comportamento dos componentes inalterados (apenas a fonte dos ícones muda)

## Capabilities

### New Capabilities
- `icon-system`: Define que todos os ícones da interface DEVEM ser provenientes do Lucide (`lucide-react`), garantindo consistência visual e facilidade de manutenção

### Modified Capabilities
<!-- Nenhuma capability existente é modificada — é uma mudança puramente de implementação. -->

## Impact

- **Nova dependência**: `lucide-react` (adicionar ao `package.json`)
- **8 componentes afetados** com substituição de imports:
  - `App.tsx` — FiEye, FiEyeOff → Eye, EyeOff
  - `TopHeader.tsx` — FiSearch, FiBell, FiMessageCircle → Search, Bell, MessageCircle
  - `QuickActions.tsx` — FiArrowRight, FiDollarSign, FiShield, FiShoppingBag, GiPiggyBank → ArrowRight, DollarSign, Shield, ShoppingBag, PiggyBank
  - `AccountCard.tsx` — FiChevronRight, BsBank → ChevronRight, Landmark
  - `CreditCardCard.tsx` — FiChevronRight, BsCreditCard → ChevronRight, CreditCard
  - `InvestmentCard.tsx` — FiChevronRight, FiTrendingUp → ChevronRight, TrendingUp
  - `BottomNavigation.tsx` — FiHome, FiFileText, FiDollarSign, FiHeart, FiMenu → Home, FileText, DollarSign, Heart, Menu
- Nenhuma mudança de API, lógica de negócio ou layout
