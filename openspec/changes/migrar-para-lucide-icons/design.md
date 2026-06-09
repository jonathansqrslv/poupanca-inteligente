## Context

O protótipo atualmente importa ícones de três fontes diferentes via `react-icons`: Feather (`fi`), Game Icons (`gi`) e Bootstrap (`bs`). São 17 ícones distribuídos em 8 arquivos de componente. O `react-icons` é uma biblioteca agregadora que inclui todos os pacotes, resultando em bundle maior. O Lucide (`lucide-react`) é uma biblioteca independente, sucessora do Feather, com melhor tree-shaking e manutenção ativa.

## Goals / Non-Goals

**Goals:**
- Substituir todos os ícones dos componentes por equivalentes do Lucide
- Remover imports de `react-icons/fi`, `react-icons/gi` e `react-icons/bs`
- Instalar `lucide-react` como dependência
- Garantir que o Lucide pode substituir `react-icons` completamente (remover `react-icons` se viável)

**Non-Goals:**
- Não alterar o layout, comportamento ou funcionalidade dos componentes
- Não alterar nomes de props, estrutura de componentes ou estilos
- Não adicionar novos ícones além dos que já existem no projeto
- Não refatorar a estrutura de componentes

## Decisions

1. **`lucide-react` vs `react-icons/lu`**: Optamos por `lucide-react` (pacote oficial do Lucide) em vez de `react-icons/lu` porque:
   - É o pacote mantido pela equipe do Lucide, garantindo atualizações mais rápidas
   - Oferece melhor tree-shaking (importação nomeada direta sem o agregador)
   - O usuário pediu explicitamente https://lucide.dev/ — usar o pacote oficial é mais alinhado
2. **Remoção do `react-icons`**: Após a migração, `react-icons` pode ser removido do `package.json` se não houver mais nenhum uso. Vamos verificar durante a implementação.
3. **Mapeamento direto**: Feather e Lucide compartilham a mesma origem — os nomes dos ícones são idênticos com prefixo diferente (`FiX` → `X`). Para ícones de outras bibliotecas (GiPiggyBank → PiggyBank, BsBank → Landmark, BsCreditCard → CreditCard), usamos os equivalentes do Lucide.

## Risks / Trade-offs

- **Diferença visual sutil**: Lucide possui refinamentos visuais em relação ao Feather (traços levemente diferentes). [Risco] → Baixo, pois Lucide é derivado do Feather e as diferenças são mínimas. Verificar visualmente após migração.
- **Ícone PiggyBank**: Pode não existir com exatamente o mesmo design do Game Icons. [Risco] → Lucide tem `PiggyBank`; o estilo pode ser diferente, mas será consistente com o resto do sistema.
- **Ícone Landmark para "banco"**: O Lucide não tem um ícone "Bank" — `Landmark` é o equivalente mais próximo (prédio com colunas). [Risco] → Baixo, é o símbolo universal para banco.
- **Regressão visual**: Algum ícone pode quebrar ou não renderizar. [Mitigação] → Fazer build e verificar visualmente no dev server após implementação.
