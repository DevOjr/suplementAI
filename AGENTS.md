# AGENTS.md — Instruções operacionais (SuplementAI)

Este arquivo é a fonte de verdade operacional para agentes que trabalham neste repositório (TRAE, Cursor, Copilot e similares). Ele define a stack obrigatória, as travas de escopo do MVP e as regras que **não** podem ser violadas.

## 1. O que é o SuplementAI

Vitrine de afiliados que compara suplementos alimentares de academia vendidos em **Shopee**, **Mercado Livre** e **Amazon**, com foco em **custo por dose**, menor preço real e curadoria técnica.

- Não é loja: **não há carrinho, checkout, pagamento ou login** no MVP.
- O produto não vende — ele **compara** e encaminha o usuário para a loja oficial.
- Público majoritariamente mobile, vindo de redes sociais. **Mobile-first é obrigatório.**

## 2. Stack obrigatória (não alterar sem decisão registrada)

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript `strict: true` |
| Estilo | Tailwind CSS + shadcn/ui + Lucide Icons |
| Dados (Fase 2) | PostgreSQL (Supabase) + Prisma ORM |
| Deploy alvo | Vercel |

## 3. Trava de escopo do MVP — PROIBIDO nesta fase

- CMS (Contentful, Sanity, Strapi) e MDX.
- NextAuth, Clerk, Auth.js ou qualquer autenticação de usuário.
- Biblioteca pesada de gráficos (Recharts, Chart.js, D3).
- Cache distribuído, filas ou workers (Redis, Kafka, BullMQ).
- `next/font/google` ou qualquer recurso que exija rede no momento do `npm run build`.
- Carrinho, checkout, cupom ou fluxo de pagamento.

### 3.1 Camada visual ampliada (permitida sob supervisão)

Bibliotecas criativas de UI, animação e 3D (`three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`) são permitidas **exclusivamente** na camada visual sob responsabilidade do agente `Designer_Suplementai`, devendo sempre usar Client Components (`"use client"`) com `next/dynamic` (`{ ssr: false }`) e fallback leve para preservar performance mobile e build SSR.

Qualquer necessidade fora deste escopo deve ser registrada como **backlog da Fase 2** em `docs/PROJECT_PLAN.md`, não implementada agora.

## 4. Regras de domínio (obrigatórias)

1. **Dinheiro em centavos.** Todo valor monetário é `Int` em centavos (`priceInCents`). Nunca usar `float` para dinheiro.
2. **Custo por dose é função pura.**
   ```ts
   custoPorDose = priceInCents / totalServings
   ```
   Implementado em `src/lib/pricing.ts`. Nenhum componente recalcula isso por conta própria.
3. **Formatação de moeda centralizada.** Usar `formatBRL(cents)` de `src/lib/pricing.ts`.
4. **Dose sempre descrita.** Todo produto tem `servingSizeDesc` (ex.: `"3g"`, `"30g"`, `"3 cápsulas"`) para dar contexto ao número.
5. **Dados não inventados.** Preços, avaliações, laudos e disponibilidade nunca são estimados. Dados ainda não coletados são marcados explicitamente como mock (`src/data/mock-products.ts`).

## 5. Link de saída e afiliados (obrigatório)

Todo CTA que leva à loja parceira:

- aponta para `/api/out/[offerId]` (rota server-side), **nunca** para a URL da loja direto;
- abre em nova aba com `target="_blank"`;
- usa `rel="nofollow sponsored noopener"`.

```tsx
<a href={`/api/out/${offer.id}`} target="_blank" rel="nofollow sponsored noopener">
  Ver menor preço na {offer.store}
</a>
```

A rota `/api/out/[offerId]` responde com `302` para a URL da loja e sempre envia `Cache-Control: no-store`. Oferta inexistente **não** retorna erro: responde `302` para `/produtos`, preservando a retenção mobile-first no funil. O `404` é reservado apenas a falhas de roteamento da própria aplicação.

Disclosure de afiliado é obrigatório no rodapé e visível próximo aos CTAs.

## 6. Privacidade e LGPD (obrigatório)

- **Nunca** salvar IP em texto puro. Usar hash SHA-256 com salt (`IP_HASH_SALT`).
- Segredos vivem em variáveis de ambiente (`.env.local`, nunca commitado).
- Não introduzir cookies ou rastreadores de terceiros sem base legal e consentimento.
- Coletar o mínimo necessário: o MVP só mede cliques de saída de forma anonimizada.

## 7. Fluxo de trabalho e qualidade

- Antes de finalizar qualquer tarefa, rodar `npm run build` e garantir **zero erros** de TypeScript e ESLint.
- Comandos locais: `npm install`, `npm run dev`, `npm run build`, `npm run lint`.
- Não instalar dependências desnecessárias. Manter arquivos modulares e limpos.
- Preservar `.agents/`, `docs/`, `AGENTS.md`, `README.md` e `.git/` em qualquer operação de setup.

## 8. Git e commits

- **Invocar `.agents/skills/commit-conventions/SKILL.md` antes de qualquer commit, staging ou push.**
- Commits apenas com autorização explícita do usuário.
- Usar **caminhos explícitos**: proibido `git add .` e `git add -A`.
- Escopos válidos: `web`, `ui`, `catalog`, `tracking`, `db`, `docs`, `skills`, `agents`, `repo`.
- Um commit, uma mudança lógica. Nunca `git push --force` em `main`.

## 9. Skills deste repositório

- `.agents/skills/commit-conventions/SKILL.md` — formato, emojis e escopos de commit.
- `.agents/skills/project-orchestrator-suplementai/SKILL.md` — papel de orquestração de produto e engenharia do SuplementAI.
- `.agents/skills/designer-cro-suplementai/SKILL.md` — diretrizes de UI/UX, CRO, motion e 3D performático para o Designer_Suplementai.
