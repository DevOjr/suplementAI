# SuplementAI

Vitrine comparadora de suplementos alimentares de academia. Em vez de listar preços de pote, o SuplementAI mostra **quanto custa cada dose** — a métrica que realmente importa para quem treina — e encaminha o usuário para a loja oficial com o menor preço real.

> **Modelo de negócio:** vitrine de afiliados (Shopee, Mercado Livre, Amazon). O projeto não possui carrinho, checkout ou login.

## Por que custo por dose

Dois potes de creatina de 300g podem custar R$ 54,90 e R$ 74,90 e, ainda assim, entregar o mesmo custo por dose — ou não. O SuplementAI normaliza dose, quantidade de doses e preço para que a comparação seja honesta e imediata.

- `custoPorDose = priceInCents / totalServings`
- Valores monetários são sempre armazenados em **centavos** (`Int`).

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript (`strict: true`) |
| Estilo | Tailwind CSS + shadcn/ui + Lucide Icons |
| Dados (Fase 2) | PostgreSQL (Supabase) + Prisma ORM |
| Deploy alvo | Vercel |

## Como rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # validação de produção (TypeScript + ESLint)
npm run lint     # apenas lint
```

> O MVP não exige variáveis de ambiente. Segredos futuros (ex.: `IP_HASH_SALT`) vão em `.env.local`, a partir do modelo `.env.example`.

## Rotas

| Rota | Descrição |
|---|---|
| `/` | Home: hero focado em economia por dose, destaques e metodologia |
| `/produtos` | Catálogo com filtro por categoria, busca e ordenação |
| `/produtos/[slug]` | Ficha técnica, matemática do custo por dose e comparativo de ofertas |
| `/blog` | Área de conteúdo (em breve) |
| `/api/out/[offerId]` | Redirecionamento de saída (302) para a loja — com `no-store` |

## Estrutura de pastas

```
.agents/skills/          Skills do agente (commit-conventions, project-orchestrator-suplementai)
docs/                    Documentação viva (PROJECT_PLAN, ARCHITECTURE)
public/images/products/  SVGs locais dos produtos
src/app/                 Rotas do App Router
src/components/          Componentes de UI e de produto
src/components/ui/       Componentes base no padrão shadcn/ui
src/data/                Mock tipado do catálogo
src/lib/                 Utilitários puros (preço, cn)
src/types/               Contratos de domínio (Category, Product, Offer)
```

## Link de saída

Todos os CTAs apontam para `/api/out/[offerId]` com `target="_blank"` e `rel="nofollow sponsored noopener"`. A rota resolve a oferta e responde com `302` para a loja, sempre com `Cache-Control: no-store`.

## Privacidade (LGPD)

Nenhum dado pessoal é coletado no MVP. IP nunca é salvo em texto puro — quando o tracking entrar (Fase 2), será usado apenas hash SHA-256 com salt (`IP_HASH_SALT`).

## Documentação

- [Plano do projeto](docs/PROJECT_PLAN.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Instruções para agentes](AGENTS.md)
