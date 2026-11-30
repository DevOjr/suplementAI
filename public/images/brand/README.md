# Assets de marca — `public/images/brand/`

Pasta oficial dos assets visuais do SuplementAI. Estes arquivos alimentam a
Navbar, o Footer e a seção **"Critérios de Curadoria SuplementAI"** da Home.
Regras completas em `.agents/skills/designer-cro-suplementai/SKILL.md` (§ 3, § 4 e § 7).

## Arquivos

| Arquivo | Papel | Formato | Dimensões recomendadas | Onde é usado |
|---|---|---|---|---|
| `logo-badge.png` | Emblema oficial da marca | PNG (fundo transparente) | 512×512 (quadrado, `1:1`) | Navbar (`h-11 w-11` mobile / `h-12 w-12` desktop) e Footer (`h-10 w-10`) |
| `mascote-cientista.png` | Apoio ao critério **Cálculo Real por Dose** | PNG (fundo branco/transparente) | 1024×1024 (`1:1`) | Card branco da seção de critérios |
| `mascote-ofertas.png` | Apoio ao critério **Monitoramento de Menor Preço** | PNG (fundo branco/transparente) | 1024×1024 (`1:1`) | Card branco da seção de critérios |
| `mascote-coach.png` | Apoio ao critério **Pureza e Concentração** | PNG (fundo branco/transparente) | 1024×1024 (`1:1`) | Card branco da seção de critérios |

> Todos os assets são quadrados (`1:1`). Manter a proporção evita distorção com
> `object-contain`.

## Regra de aplicação (obrigatória)

1. **Superfície branca pura (`#FFFFFF`).** Mascotes nunca ficam sobre degradês
   amarelos, auras coloridas fortes ou caixas com borda — o recorte é
   integrado ao card branco.
2. **`mix-blend-multiply`.** Aplicar o utilitário `.mascot-blend` (ou
   `mix-blend-multiply`) para eliminar o branco residual do recorte e fundir a
   ilustração ao fundo.
3. **Tamanho contido.** Mascotes em `w-24 h-24` a `w-28 h-28` com
   `object-contain`. O logo-badge respeita o mínimo de **44px** de altura para
   legibilidade.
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
