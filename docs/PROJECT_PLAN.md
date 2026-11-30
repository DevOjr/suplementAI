# PROJECT PLAN — SuplementAI

Documento vivo de escopo e execução. Registra o que já foi **concluído**, o que está **em andamento** e o **backlog** futuro.

Última atualização: 2026-11-30

---

## 1. Objetivo do produto

Ajudar o consumidor de suplementos a responder uma única pergunta: **qual produto entrega a dose mais barata de verdade?**

O SuplementAI organiza catálogo próprio, normaliza dose e quantidade de doses e exibe o **custo por dose** como métrica principal. A conversão acontece por encaminhamento à loja oficial (afiliado).

Métricas de sucesso do MVP (sem baseline ainda):

- cliques de saída por produto e por loja;
- CTR do CTA principal na ficha de produto;
- tempo até o primeiro clique de saída.

> Sem baseline definido, não há meta numérica. Primeiro medir, depois propor metas.

---

## 2. Etapa 1 — Frontend MVP [CONCLUÍDO]

Marco: vitrine estática tipada, com mock de catálogo, rodando sem banco de dados.

| # | Entrega | Estado |
|---|---|---|
| 1 | Setup Next.js 15 (App Router) + TypeScript strict + Tailwind + shadcn/ui | DONE |
| 2 | Camada de domínio tipada (`Category`, `Product`, `Offer`) | DONE |
| 3 | Funções puras de preço (`formatBRL`, `calculateCostPerDose`) | DONE |
| 4 | Mock tipado do catálogo (4 categorias, 5 produtos) | DONE |
| 5 | Layout global: Navbar e Footer com disclosure de afiliado | DONE |
| 6 | Home com hero, destaques e metodologia | DONE |
| 7 | Catálogo `/produtos` com filtro, busca e ordenação | DONE |
| 8 | Ficha de produto `/produtos/[slug]` com comparativo de ofertas | DONE |
| 9 | Blog `/blog` como placeholder ("em breve") | DONE |
| 10 | Rota de saída `/api/out/[offerId]` (302 + `no-store`) | DONE |
| 11 | Build limpo (`npm run build`) | DONE |

### 2.1 Critérios de aceite do MVP

1. `npm run build` passa sem erro de TypeScript ou ESLint.
2. Todas as rotas renderizam em viewport mobile sem quebra de layout.
3. O custo por dose é o maior destaque visual do `ProductCard`.
4. Todo CTA para loja usa `/api/out/[offerId]`, `target="_blank"` e `rel="nofollow sponsored noopener"`.
5. Oferta inexistente em `/api/out/[offerId]` redireciona (302) para `/produtos`.
6. Nenhum IP é armazenado em texto puro.
7. `.env*`, `node_modules/` e `.next/` ignorados pelo Git.

---

## 3. Etapa 2 — Supabase + Prisma + Tracking [CONCLUÍDO]

Marco: catálogo lido do PostgreSQL real (Supabase `sa-east-1`) e cliques de saída persistidos de forma anonimizada.

### 3.1 Persistência real

- Prisma ORM + PostgreSQL (Supabase) provisionados na região `sa-east-1`.
- Mock migrado para seed idempotente (`prisma/seed.ts`, `upsert` por `slug`): 4 categorias, 5 produtos, 11 ofertas.
- Modelos aplicados: `Category`, `Product`, `Offer`, `ClickEvent` (ver `docs/ARCHITECTURE.md`).
- Catálogo lido do banco via `src/lib/catalog.ts`, com fallback seguro para o mock.
- Escopos de commit: `db`, `catalog`.

### 3.2 Tracking real de cliques

- `ClickEvent` persistido em `/api/out/[offerId]` antes do redirect, de forma **não bloqueante**.
- Hash de IP com SHA-256 + `IP_HASH_SALT` (nunca IP puro) + filtro de bots.
- Escopo de commit: `tracking`.

---

## 4. Etapa 3 — RLS + Deploy Vercel [CONCLUÍDO]

Marco: banco blindado e MVP público em produção com deploy automático.

- RLS habilitado nas 4 tabelas do schema `public` (`Category`, `Product`, `Offer`, `ClickEvent`), sem policies públicas: acesso direto por `anon`/`authenticated` bloqueado, mantendo o acesso via Prisma (role `postgres`).
- Projeto Vercel `suplementai` vinculado ao repositório `DevOjr/suplementAI` (branch `main`), com deploy automático a cada push.
- Variáveis de produção e preview configuradas: `DATABASE_URL`, `DIRECT_URL`, `IP_HASH_SALT`, `NEXT_PUBLIC_SITE_URL`.
- Produção pública em `https://suplementai-five.vercel.app`.
- SEO técnico conectado a `NEXT_PUBLIC_SITE_URL` (`metadataBase`, `/sitemap.xml`, `/robots.txt`).
- Escopos de commit: `docs`, `web`.

---

## 5. Etapa 4 — Go-to-Market & Receita (PRÓXIMO CICLO)

Marco: transformar a vitrine publicada em canal de receita por afiliados.

1. **Domínio customizado** `suplementai.com.br` apontado na Vercel e `NEXT_PUBLIC_SITE_URL` atualizado para ele.
2. **Cadastro nas plataformas de afiliados** (Shopee, Mercado Livre, Amazon) e geração dos links rastreáveis.
3. **Substituição dos `affiliateUrl` placeholder** pelos links reais (via `prisma/seed.ts` ou Prisma Studio — ver `docs/OPERATIONS.md`).
4. **Validação dos primeiros cliques** reais na tabela `ClickEvent` (por oferta, loja e origem UTM).
5. Definir baseline de métricas antes de propor metas.

---

## 6. Backlog Fase 2

Itens aprovados fora do escopo do MVP, organizados por tema. Nenhum entra em produção sem uma etapa explícita.

### 6.1 Evolução visual (prioridade média)

- Apresentação imersiva 3D/WebGL (Three.js) dos produtos.
- Imagens reais dos produtos (substituindo os SVGs do MVP).

### 6.2 Orquestração multiagente de marketing e conteúdo (prioridade baixa nesta fase)

- Agentes de conteúdo, curadoria e captação comercial.
- Depende de catálogo real e de volume de conteúdo.

### 6.3 Blog com artigos e laudos

- Guias e análises baseadas em laudos.
- Páginas de categoria indexáveis.

### 6.4 Histórico de preços

- Persistir a evolução de `priceInCents` por oferta e exibir a variação na ficha do produto.

### 6.5 Painel de métricas

- Agregação de `ClickEvent` por loja, produto e período.

---

## 7. Itens proibidos nesta fase (trava de escopo)

- Carrinho, checkout, cupom, pagamento.
- Login, cadastro ou qualquer autenticação.
- CMS e MDX.
- Biblioteca pesada de gráficos.
- Cache distribuído, filas ou workers.
- `next/font/google` ou qualquer recurso que exija rede no `npm run build`.
- Integração automática com APIs de lojas (scraping proibido).

---

## 8. Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Preços desatualizados | Perda de confiança | Coleta manual registrada como pendência; exibir data de coleta |
| Dados mock confundidos com reais | Decisão errada do usuário | Fallback explícito e aviso em `AGENTS.md` |
| Comparação injusta entre produtos não equivalentes | Curadoria ruim | Sempre exibir `servingSizeDesc` junto do custo por dose |
| Crescimento de escopo (3D, CMS, login) | Atraso da receita | Trava de escopo em `AGENTS.md` e neste documento |
| Link de afiliado placeholder em produção | Receita perdida | Etapa 4 substitui os `affiliateUrl` antes da divulgação |

---

## 9. Pendências conhecidas

- Substituir os SVGs de produto por imagens reais.
- Construir o painel de agregação de `ClickEvent` (por loja e produto).
- Definir baseline de métricas antes de propor metas.
- Validar requisitos de disclosure de afiliado por loja.
- Substituir os links de afiliado placeholder pelos reais (Etapa 4).
