# ARCHITECTURE — SuplementAI

Documento vivo de arquitetura. Descreve o frontend (Next.js 15 na Vercel), a camada de dados (Prisma + Supabase com RLS), o fluxo de redirecionamento/tracking e o SEO técnico.

Última atualização: 2026-11-30 — produção em `https://suplementai-five.vercel.app`

---

## 1. Visão geral

A aplicação é **Next.js 15 (App Router)** com renderização server-side e persistência em **PostgreSQL (Supabase) via Prisma ORM**. O catálogo (categorias, produtos e ofertas) é lido do banco em tempo de renderização, com **fallback seguro** para o mock tipado caso o banco esteja temporariamente inacessível ou ainda não tenha sido populado.

```
Visitante (mobile)  —  https://suplementai-five.vercel.app
      │
      ▼
Vercel  ──►  Next.js 15 (App Router, ISR 60s)
      │
      ▼
src/lib/catalog.ts  ──►  Prisma ORM  ──►  PostgreSQL (Supabase, sa-east-1, RLS ativado)
      │                    │ fallback se o banco falhar
      │                    └──►  src/data/mock-products.ts   (catálogo de referência)
      │                    src/lib/pricing.ts                (cálculo puro de preço)
      │                    src/types/supplement.ts           (contratos de domínio)
      ▼
ProductCard / Ficha do produto
      │  CTA
      ▼
GET /api/out/[offerId]  ──►  Prisma: busca a Offer pelo id
                        ├──►  ClickEvent não bloqueante (ipHash SHA-256 + salt, userAgent, referer, UTMs)
                        └──►  302 Location: <affiliateUrl>  +  Cache-Control: no-store

SEO técnico: /sitemap.xml e /robots.txt derivados de NEXT_PUBLIC_SITE_URL.
```

Limites de confiança:

- O **conteúdo do catálogo** (nome, marca, preço, descrição) é dado de origem externa e deve ser tratado como texto simples, nunca como HTML.
- A **rota de saída** é a única superfície que executa ação externa (redirect) e a única que grava dados de clique.
- O **destino do redirect** nunca vem do cliente — apenas do registro da oferta persistido — o que impede open redirect.
- O **banco tem Row Level Security ativado**: as roles públicas (`anon`/`authenticated`) não leem nem escrevem nas tabelas; o acesso é exclusivo do Prisma (role `postgres`).

---

## 2. Camadas

| Camada | Pasta | Responsabilidade |
|---|---|---|
| Rotas (App Router) | `src/app/` | Páginas, layout global, metadata e route handlers |
| Componentes de produto | `src/components/` | `ProductCard`, `Navbar`, `Footer`, controles de catálogo |
| Design system | `src/components/ui/` | Primitivos no padrão shadcn/ui (button, badge, card, select, input, separator) |
| Domínio | `src/types/` | Contratos `Category`, `Product`, `Offer` |
| Dados (leitura) | `src/lib/catalog.ts` | Consultas Prisma + regras de melhor oferta, custo por dose, filtro e ordenação |
| Dados (fallback) | `src/data/mock-products.ts` | Catálogo de referência usado quando o banco não responde |
| Banco | `src/lib/prisma.ts` | Cliente Prisma singleton |
| Analytics | `src/lib/analytics.ts` | `hashIp` (SHA-256 + salt), extração de IP e filtro de bots |
| Utilitários | `src/lib/` | `pricing.ts` (funções puras), `utils.ts` (`cn`) |
| Schema/seed | `prisma/` | `schema.prisma` e `seed.ts` (idempotente) |

### 2.1 Regra de fronteira

- Páginas **não** calculam preço nem consultam o banco diretamente: usam `src/lib/catalog.ts`.
- Páginas **não** acessam `prisma` fora de `catalog.ts` e do route handler de saída.
- Componentes de UI não conhecem o domínio; recebem props tipadas.
- Nenhum componente monta link direto para loja. Sempre `/api/out/[offerId]`.
- O banco é sempre lido com `try/catch`: falha de banco cai no mock e **nunca** derruba a página.

---

## 3. Modelagem de dados

### 3.1 Estado atual (banco real)

Schema Prisma aplicado no Supabase (`prisma/schema.prisma`), populado por `prisma/seed.ts` (idempotente, `upsert` por `slug`). Os mesmos 4 modelos alimentam a vitrine.

### 3.2 Schema Prisma (vigente)

```prisma
model Category {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  description String
  products    Product[]
  createdAt   DateTime  @default(now())
}

model Product {
  id              String   @id @default(cuid())
  name            String
  slug            String   @unique
  brand           String
  description     String
  imageUrl        String
  badge           String?
  totalServings   Int
  servingSizeDesc String
  rating          Float
  reviewCount     Int
  isActive        Boolean  @default(true)
  categoryId      String
  category        Category @relation(fields: [categoryId], references: [id])
  offers          Offer[]
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@index([categoryId])
}

model Offer {
  id           String       @id @default(cuid())
  storeName    String       // "Shopee" | "Mercado Livre" | "Amazon"
  priceInCents Int          // dinheiro SEMPRE em centavos
  affiliateUrl String
  isBestOffer  Boolean      @default(true)
  inStock      Boolean      @default(true)
  productId    String
  product      Product      @relation(fields: [productId], references: [id], onDelete: Cascade)
  clicks       ClickEvent[]
  updatedAt    DateTime     @updatedAt

  @@index([productId])
  @@index([storeName])
}

model ClickEvent {
  id          String   @id @default(cuid())
  offerId     String
  offer       Offer    @relation(fields: [offerId], references: [id], onDelete: Cascade)
  ipHash      String   // SHA-256(ip + IP_HASH_SALT) — nunca IP puro
  userAgent   String?
  referer     String?
  utmSource   String?
  utmMedium   String?
  utmCampaign String?
  createdAt   DateTime @default(now())

  @@index([offerId, createdAt])
}
```

> A identidade usada nos CTAs (`/api/out/{offerId}`) é `Offer.id`. O seed grava ofertas com ids estáveis (`{slug-do-produto}-{loja}`), de modo que os links do catálogo e do banco coincidem.

### 3.3 Decisões de modelagem

| Decisão | Motivo |
|---|---|
| `priceInCents: Int` | Evita erro de arredondamento de `float` em dinheiro |
| `totalServings` separado de `servingSizeDesc` | Permite cálculo exato e exibição contextual da dose |
| Preço na `Offer`, não no `Product` | O mesmo produto varia de preço por loja; a comparação é por oferta |
| `badge` como `String?` no `Product` | Selo é curadoria editorial, não regra de negócio rígida |
| `isActive` no `Product` | Permite retirar um produto da vitrine sem apagar histórico |
| `ClickEvent` separado da `Offer` | Permite agregação e retenção independentes dos dados comerciais |
| `@@index([offerId, createdAt])` | Otimiza a agregação de cliques por oferta e período |

---

## 4. Fluxo de redirecionamento e tracking

### 4.1 Fluxo vigente

1. O CTA do `ProductCard`/ficha aponta para `/api/out/{offerId}` com `target="_blank"` e `rel="nofollow sponsored noopener"`.
2. A rota `GET /api/out/[offerId]` busca a `Offer` no PostgreSQL via Prisma.
3. **Oferta encontrada**
   - registra `ClickEvent` (não bloqueante) e responde `302` para `offer.affiliateUrl` com `Cache-Control: no-store`.
4. **Oferta não encontrada** → `302` para `/produtos` (mantém o usuário no funil; nunca um beco sem saída).
5. **Banco indisponível** → fallback para o catálogo de referência; se a oferta existir no mock, redireciona sem persistir clique.

```ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ offerId: string }> },
) {
  const { offerId } = await params;
  // 1) busca a oferta no banco; 2) registra ClickEvent em try/catch não bloqueante;
  // 3) responde 302 para offer.affiliateUrl com Cache-Control: no-store.
}
```

### 4.2 Tracking (LGPD)

- `ipHash = sha256(IP_HASH_SALT + ":" + ip)` — o IP em texto puro **nunca** é gravado.
- O IP é lido de `x-forwarded-for` / `x-real-ip` (a Vercel envia `x-forwarded-for`).
- `userAgent`, `referer` e UTMs (`utm_source`, `utm_medium`, `utm_campaign`) são registrados de forma mínima.
- User-agents de bot/crawler são filtrados e não geram clique.
- **Falha no tracking não bloqueia o redirect**: o `create` roda em `try/catch` e apenas loga no console.

### 4.3 Notas de segurança do redirect

- Nunca aceitar URL de destino vinda do cliente (evita open redirect). A URL vem sempre do registro da oferta.
- `no-store` impede cache de um redirect com destino variável.
- `rel="sponsored"` é obrigatório por política de links de afiliado.

---

## 5. Renderização e performance

- Páginas de catálogo e produto são **Server Components**; consultam o banco via `src/lib/catalog.ts`.
- `/`, `/produtos` e `/produtos/[slug]` usam `revalidate = 60` (ISR): os preços são lidos do banco e revalidados a cada minuto.
- Apenas `CatalogControls` é client component, por depender de interação.
- Sem `next/font/google`: o app usa a pilha de fontes do sistema para não depender de rede no build.
- Imagens de produto são SVGs locais em `public/images/products/`, servidos por `next/image`.
- Os parâmetros de rota no Next 15 são assíncronos (`Promise`), inclusive em route handlers.

### 5.1 SEO técnico

- `NEXT_PUBLIC_SITE_URL` é a **fonte única** da URL canônica. Em produção aponta para o domínio público; localmente, para `http://localhost:3000`.
- `src/app/layout.tsx` define `metadataBase` a partir dessa variável, o que resolve URLs relativas de `openGraph`/`alternates`.
- `src/app/sitemap.ts` gera `/sitemap.xml` com as rotas estáticas (`/`, `/produtos`, `/blog`) e uma entrada por produto ativo (via `fetchProducts`).
- `src/app/robots.ts` gera `/robots.txt` liberando o crawl, bloqueando `/api/` e apontando o `sitemap`.
- Nenhuma URL de produção fica hardcoded: todos os pontos usam `process.env.NEXT_PUBLIC_SITE_URL || "<fallback>"`.

---

## 6. Variáveis de ambiente

| Variável | Obrigatória | Uso |
|---|---|---|
| `DATABASE_URL` | Sim | Conexão via pooler do Supabase (pgbouncer, 6543) usada em runtime |
| `DIRECT_URL` | Sim | Conexão direta (5432) usada por migrations e `prisma db push` |
| `NEXT_PUBLIC_SITE_URL` | Sim (SEO) | URL canônica; consumida por `layout.tsx` (`metadataBase`), `sitemap.ts` e `robots.ts` |
| `IP_HASH_SALT` | Sim (tracking) | Salt do hash SHA-256 do IP no tracking de cliques |

Segredos vivem em `.env` (local) — nunca versionado. O `.env.example` documenta o formato sem valores reais.

---

## 7. Evolução

- **Coleta de afiliados:** importação assistida de preços por loja (sem scraping).
- **Painel de métricas:** agregação de `ClickEvent` por loja, produto e período.
- **Fase 2+:** camada 3D e multiagente de marketing, sobre a mesma modelagem de dados.
