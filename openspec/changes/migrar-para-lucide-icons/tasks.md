## 1. Setup

- [x] 1.1 Install `lucide-react` as a project dependency

## 2. Update App.tsx Icons

- [x] 2.1 Replace `import { FiEye, FiEyeOff } from 'react-icons/fi'` with `import { Eye, EyeOff } from 'lucide-react'`

## 3. Update TopHeader.tsx Icons

- [x] 3.1 Replace `import { FiSearch, FiBell, FiMessageCircle } from 'react-icons/fi'` with `import { Search, Bell, MessageCircle } from 'lucide-react'`

## 4. Update QuickActions.tsx Icons

- [x] 4.1 Replace `import { FiArrowRight, FiDollarSign, FiShield, FiShoppingBag } from 'react-icons/fi'` with `import { ArrowRight, DollarSign, Shield, ShoppingBag } from 'lucide-react'`
- [x] 4.2 Replace `import { GiPiggyBank } from 'react-icons/gi'` — add `PiggyBank` to the lucide-react import and remove the react-icons/gi import

## 5. Update AccountCard.tsx Icons

- [x] 5.1 Replace `import { FiChevronRight } from 'react-icons/fi'` and `import { BsBank } from 'react-icons/bs'` with `import { ChevronRight, Landmark } from 'lucide-react'`
- [x] 5.2 Update the JSX: `BsBank` → `Landmark` in the template

## 6. Update CreditCardCard.tsx Icons

- [x] 6.1 Replace `import { FiChevronRight } from 'react-icons/fi'` and `import { BsCreditCard } from 'react-icons/bs'` with `import { ChevronRight, CreditCard } from 'lucide-react'`
- [x] 6.2 Update the JSX: `BsCreditCard` → `CreditCard` in the template

## 7. Update InvestmentCard.tsx Icons

- [x] 7.1 Replace both `import { FiChevronRight } from 'react-icons/fi'` and `import { FiTrendingUp } from 'react-icons/fi'` with a single `import { ChevronRight, TrendingUp } from 'lucide-react'`

## 8. Update BottomNavigation.tsx Icons

- [x] 8.1 Replace `import { FiHome, FiFileText, FiDollarSign, FiHeart, FiMenu } from 'react-icons/fi'` with `import { Home, FileText, DollarSign, Heart, Menu } from 'lucide-react'`

## 9. Cleanup

- [x] 9.1 Remove `react-icons` from `package.json` dependencies if no remaining references exist
- [x] 9.2 Run `npm install` to update lockfile

## 10. Verify

- [x] 10.1 Run `npm run build` (tsc + vite build) and confirm zero errors
- [x] 10.2 Run `npm run lint` and confirm no new warnings
- [x] 10.3 Start dev server and visually confirm all icons render correctly
