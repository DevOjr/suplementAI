# Assets de marca — `public/images/brand/`

Pasta oficial dos assets visuais do SuplementAI. Regras completas em
`.agents/skills/designer-cro-suplementai/SKILL.md` (§ 3, § 4 e § 7).

## Arquivos

| Arquivo | Papel | Formato | Dimensões recomendadas | Estado/uso |
|---|---|---|---|---|
| `logo-icon.png` | Novo emblema legível sem texto miúdo | PNG transparente | 512×512 (`1:1`) | Pendente de exportação pelo Figma AI Bridge; depois usar na Navbar e Footer |
| `logo-badge.png` | Emblema anterior com wordmark incorporado | PNG | 2048×2048 (`1:1`) | Fallback temporário na Navbar e Footer enquanto `logo-icon.png` não for exportado |
| `avatar-nutricao.png` | Retrato oficial do agente de nutrição | PNG com fundo branco | 1024×1024 (`1:1`) | Pendente de exportação; fallback atual: `mascote-cientista.png` |
| `avatar-ofertas.png` | Retrato oficial do agente de ofertas | PNG com fundo branco | 1024×1024 (`1:1`) | Pendente de exportação; fallback atual: `mascote-ofertas.png` |
| `avatar-treino.png` | Retrato oficial do agente de treino | PNG com fundo branco | 1024×1024 (`1:1`) | Pendente de exportação; fallback atual: `mascote-coach.png` |
| `mascote-cientista.png` | Apoio ao critério **Cálculo Real por Dose** | PNG | 2048×2048 (`1:1`) | Card de critério e fallback do agente de nutrição |
| `mascote-ofertas.png` | Apoio ao critério **Monitoramento de Menor Preço** | PNG | 2048×2048 (`1:1`) | Card de critério e fallback do agente de ofertas |
| `mascote-coach.png` | Apoio ao critério **Pureza e Concentração** e fallback do agente de treino | PNG | 2048×2048 (`1:1`) | Card de critério e uso provisório no hub; trocar o avatar por `avatar-treino.png` |

> Todos os assets são quadrados (`1:1`). Manter a proporção evita distorção com
> `object-contain`.

## Regra de aplicação (obrigatória)

1. **Superfície branca pura (`#FFFFFF`).** Mascotes nunca ficam sobre degradês
   amarelos, auras coloridas fortes ou caixas com borda — o recorte é
   integrado ao card branco.
2. **`mix-blend-multiply`.** Aplicar o utilitário `.mascot-blend` (ou
   `mix-blend-multiply`) para eliminar o branco residual do recorte e fundir a
   ilustração ao fundo.
3. **Tamanho contido.** Mascotes/avatares em `w-12 h-12` a `w-28 h-28` com
   `object-contain`. O emblema da Navbar respeita o mínimo de **44px** de
   altura no mobile e **52px** no desktop.
4. **Sem bordas extras.** Não envolver o logo em containers com `ring`, borda ou
   `padding` que espremam a ilustração.
5. **Movimento sutil.** Micro-animação apenas discreta (hover lift de ~`-4px`),
   sempre respeitando `prefers-reduced-motion`.

## Notas técnicas

- Servidos via `next/image` com `sizes`/`width`/`height` explícitos para evitar
  layout shift.
- Otimização de imagem é feita pelo pipeline do Next.js; entregar PNG em
  resolução alta e fundo limpo é suficiente.
- Imagens de **produto** do catálogo ficam em `public/images/products/` e seguem
  outra regra (ver § 7.2 da Skill).
