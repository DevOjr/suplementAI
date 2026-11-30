# SuplementAI

Vitrine comparadora de suplementos alimentares de academia. Em vez de listar preços de pote, o SuplementAI mostra **quanto custa cada dose** — a métrica que realmente importa para quem treina — e encaminha o usuário para a loja oficial com o menor preço real.

- **Produção:** https://suplementai-five.vercel.app
- **Modelo de negócio:** vitrine de afiliados (Shopee, Mercado Livre, Amazon). Não há carrinho, checkout ou login.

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
| Banco de dados | PostgreSQL (Supabase, `sa-east-1`) com Row Level Security |
| ORM | Prisma |
| SEO | `metadataBase`, `/sitemap.xml` e `/robots.txt` derivados de `NEXT_PUBLIC_SITE_URL` |
| Deploy | Vercel (deploy automático no push para `main`) |

## Como rodar localmente

```bash
npm install

# 1. Variáveis de ambiente (nunca versionadas)
cp .env.example .env
# preencha DATABASE_URL, DIRECT_URL, IP_HASH_SALT e NEXT_PUBLIC_SITE_URL

# 2. Banco de dados (PostgreSQL/Supabase)
npx prisma db push      # cria/atualiza as tabelas
npx prisma db seed      # popula o catálogo (idempotente)

# 3. Desenvolvimento
npm run dev             # http://localhost:3000
```

Outros comandos:

```bash
npm run build    # validação de produção (TypeScript + ESLint)
npm run lint     # apenas lint
```

> O `.env` é ignorado pelo Git. O `.env.example` documenta o formato sem valores reais.

## Rotas

| Rota | Descrição |
|---|---|
| `/` | Home: hero focado em economia por dose, destaques e metodologia |
| `/produtos` | Catálogo com filtro por categoria, busca e ordenação |
| `/produtos/[slug]` | Ficha técnica, matemática do custo por dose e comparativo de ofertas |
| `/blog` | Área de conteúdo (em breve) |
| `/api/out/[offerId]` | Redirecionamento de saída (302) para a loja — com `no-store` |
| `/sitemap.xml` | Sitemap gerado a partir do catálogo ativo |
| `/robots.txt` | Regras de rastreamento e referência ao sitemap |

## Estrutura de pastas

```
.agents/skills/          Skills do agente (commit-conventions, project-orchestrator-suplementai, designer-cro-suplementai)
docs/                    Documentação viva (PROJECT_PLAN, ARCHITECTURE, OPERATIONS)
prisma/                  Schema Prisma e seed idempotente do catálogo
public/images/products/  SVGs locais dos produtos
src/app/                 Rotas do App Router (páginas, layout, sitemap, robots, route handlers)
src/components/          Componentes de UI e de produto
src/components/ui/       Componentes base no padrão shadcn/ui
src/data/                Catálogo de referência (fallback quando o banco não responde)
src/lib/                 Prisma, catálogo, analytics e utilitários puros (preço, cn)
src/types/               Contratos de domínio (Category, Product, Offer)
```

## Link de saída

Todos os CTAs apontam para `/api/out/[offerId]` com `target="_blank"` e `rel="nofollow sponsored noopener"`. A rota resolve a oferta no banco e responde com `302` para a loja, sempre com `Cache-Control: no-store`. Oferta inexistente redireciona (302) para `/produtos`.

## Privacidade (LGPD)

Nenhum dado pessoal é coletado. IP nunca é salvo em texto puro: o tracking de cliques guarda apenas o hash SHA-256 com salt (`IP_HASH_SALT`), além de `userAgent`, `referer` e UTMs de forma anonimizada.

## Documentação

- [Plano do projeto](docs/PROJECT_PLAN.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Playbook operacional](docs/OPERATIONS.md)
- [Instruções para agentes](AGENTS.md)
