# ARCHITECTURE — SuplementAI

Documento vivo de arquitetura. Descreve o frontend da Fase 1 (MVP), a modelagem de dados alvo e o fluxo de redirecionamento/tracking.

Última atualização: 2026-11-30

---

## 1. Visão geral

O MVP é uma aplicação **Next.js 15 (App Router)** com renderização majoritariamente server-side, sem banco de dados e sem estado persistente. Os dados vêm de um **mock tipado** que espelha a modelagem alvo do Prisma, para que a migração da Fase 2 não exija reescrita de componentes.

```
Visitante (mobile)
      │
      ▼
Next.js App Router  ──►  src/data/mock-products.ts   (fonte de dados do MVP)
      │                   src/lib/pricing.ts          (cálculo puro de preço)
      │                   src/types/supplement.ts     (contratos de domínio)
      ▼
ProductCard / Ficha do produto
      │  CTA
      ▼
GET /api/out/[offerId]  ──►  302 Location: <url da loja>
                        └──►  Cache-Control: no-store
```

Limites de confiança:

- O **conteúdo do catálogo** (nome, marca, preço, descrição) é dado não confiável de origem externa e deve ser tratado como texto simples, nunca como HTML.
- A **rota de saída** é a única superfície que executa ação externa (redirect). É o lugar onde o tracking entra na Fase 2.

---

## 2. Camadas do frontend

| Camada | Pasta | Responsabilidade |
|---|---|---|
| Rotas (App Router) | `src/app/` | Páginas, layout global, metadata e route handlers |
| Componentes de produto | `src/components/` | `ProductCard`, `Navbar`, `Footer`, controles de catálogo |
| Design system | `src/components/ui/` | Primitivos no padrão shadcn/ui (button, badge, card, select, input, separator) |
| Domínio | `src/types/` | Contratos `Category`, `Product`, `Offer` |
| Dados | `src/data/` | Mock tipado do catálogo |
| Utilitários | `src/lib/` | `pricing.ts` (funções puras), `utils.ts` (`cn`) |

### 2.1 Regra de fronteira

- Páginas **não** calculam preço. Elas chamam `calculateCostPerDose` e `formatBRL`.
- Componentes de UI não conhecem o domínio; recebem props tipadas.
- Nenhum componente monta link direto para loja. Sempre `/api/out/[offerId]`.

---

## 3. Modelagem de dados

### 3.1 Estado atual (MVP)

Mock tipado em `src/data/mock-products.ts`, com os mesmos campos do schema alvo.

### 3.2 Schema alvo (Prisma — Fase 2)

```prisma
model Category {
  id        String    @id @default(cuid())
  slug      String    @unique
  name      String
  description String
  products  Product[]
  createdAt DateTime  @default(now())
}

model Product {
  id              String    @id @default(cuid())
  slug            String    @unique
  name            String
  brand           String
  description     String
  imageUrl        String
  totalServings   Int       // quantidade de doses no pote
  servingSizeDesc String    // "3g", "30g", "3 cápsulas"
  badge           String?   // selo semântico de curadoria
  rating          Float
  reviewCount     Int
  categoryId      String
  category        Category  @relation(fields: [categoryId], references: [id])
  offers          Offer[]
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  @@index([categoryId])
}

model Offer {
  id           String    @id @default(cuid())
  productId    String
  product      Product   @relation(fields: [productId], references: [id], onDelete: Cascade)
  store        String    // "Shopee" | "Mercado Livre" | "Amazon"
  url          String
  priceInCents Int       // dinheiro SEMPRE em centavos
  inStock      Boolean   @default(true)
  collectedAt  DateTime  @default(now())
  clicks       ClickEvent[]

  @@index([productId])
  @@index([store])
}

model ClickEvent {
  id          String   @id @default(cuid())
  offerId     String
  offer       Offer    @relation(fields: [offerId], references: [id], onDelete: Cascade)
  ipHash      String   // SHA-256(ip + IP_HASH_SALT) — nunca IP puro
  userAgent   String?
  referer     String?
  createdAt   DateTime @default(now())

  @@index([offerId])
  @@index([createdAt])
}
```

### 3.3 Decisões de modelagem

| Decisão | Motivo |
|---|---|
| `priceInCents: Int` | Evita erro de arredondamento de `float` em dinheiro |
| `totalServings` separado de `servingSizeDesc` | Permite cálculo exato e exibição contextual da dose |
| Preço na `Offer`, não no `Product` | O mesmo produto varia de preço por loja; a comparação é por oferta |
| `badge` como `String?` no `Product` | Selo é curadoria editorial, não regra de negócio rígida |
| `ClickEvent` separado da `Offer` | Permite agregação e retenção independentes dos dados comerciais |

---

## 4. Fluxo de redirecionamento e tracking

### 4.1 Fase 1 (atual)

1. O CTA do `ProductCard`/ficha aponta para `/api/out/{offerId}` com `target="_blank"` e `rel="nofollow sponsored noopener"`.
2. A rota `GET /api/out/[offerId]` busca a oferta no mock.
3. Oferta encontrada → `302` para `offer.url` com `Cache-Control: no-store`.
4. Oferta não encontrada → `404` com JSON de erro. Nunca redireciona.

```ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ offerId: string }> },
) {
  const { offerId } = await params;
  const offer = findOfferById(offerId);
  if (!offer) {
    return NextResponse.json({ error: "Oferta não encontrada" }, { status: 404 });
  }
  return NextResponse.redirect(offer.url, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
```

### 4.2 Fase 2 (planejado)

1. Antes do redirect, persistir `ClickEvent`.
2. `ipHash = sha256(requestIp + process.env.IP_HASH_SALT)` — IP em texto puro nunca é gravado.
3. Registrar `userAgent` e `referer` de forma limitada.
4. Falha no tracking **não** pode bloquear o redirect (fire-and-forget com tratamento de erro).
5. Agregação posterior por loja, produto e período.

### 4.3 Notas de segurança do redirect

- Nunca aceitar URL de destino vinda do cliente (evita open redirect). A URL vem sempre do registro da oferta.
- `no-store` impede cache de um redirect com destino variável.
- `rel="sponsored"` é obrigatório por política de links de afiliado.

---

## 5. Renderização e performance

- Páginas de catálogo e produto são **Server Components** por padrão.
- Apenas os controles de catálogo (`CatalogControls`) são client components, por dependerem de interação.
- Sem `next/font/google`: o MVP usa a pilha de fontes do sistema para não depender de rede no build.
- Imagens de produto são SVGs locais em `public/images/products/`, servidos por `next/image`.
- Os parâmetros de rota no Next 15 são assíncronos (`Promise`), inclusive em route handlers.

---

## 6. Variáveis de ambiente

| Variável | Fase | Uso |
|---|---|---|
| `IP_HASH_SALT` | Fase 2 | Salt do hash de IP no tracking |

Nenhuma variável é obrigatória para rodar o MVP.

---

## 7. Evolução

- **Fase 2:** substituir `src/data/mock-products.ts` por consultas Prisma, mantendo as assinaturas dos componentes.
- **Fase 2:** ativar tracking em `/api/out/[offerId]` sem alterar o contrato da rota.
- **Fase 2+:** camada 3D e multiagente de marketing, sobre a mesma modelagem de dados.
