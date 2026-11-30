# PROJECT PLAN — SuplementAI

Documento vivo de escopo. Define o que está **travado** na Fase 1 (MVP) e o que está **registrado como backlog** para a Fase 2.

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

## 2. Fase 1 — MVP (ESCOPO TRAVADO)

### 2.1 Dentro do escopo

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

### 2.2 Fora do escopo do MVP (proibido nesta fase)

- Carrinho, checkout, cupom, pagamento.
- Login, cadastro ou qualquer autenticação.
- 3D / WebGL / Three.js.
- CMS e MDX.
- Biblioteca pesada de gráficos.
- Banco de dados real (relaxado na Fase 2 — ver §3.1).
- Tracking persistido de cliques (relaxado na Fase 2 — ver §3.2).
- Integração automática com APIs de lojas.
- Conteúdo editorial real no blog.

### 2.3 Critérios de aceite do MVP

1. `npm run build` passa sem erro de TypeScript ou ESLint.
2. Todas as rotas renderizam em viewport mobile sem quebra de layout.
3. O custo por dose é o maior destaque visual do `ProductCard`.
4. Todo CTA para loja usa `/api/out/[offerId]`, `target="_blank"` e `rel="nofollow sponsored noopener"`.
5. Oferta inexistente em `/api/out/[offerId]` redireciona (302) para `/produtos`.
6. Nenhum IP é armazenado em texto puro.
7. `.env*` e `node_modules/` e `.next/` ignorados pelo Git.

---

## 3. Fase 2 — Execução em andamento

Ordenado por prioridade sugerida. A ordem é ajustável conforme oportunidade.

### 3.1 Persistência real — DONE

- Prisma ORM + PostgreSQL (Supabase) provisionados (região `sa-east-1`).
- Mock migrado para seed idempotente do banco (`prisma/seed.ts`).
- Modelos aplicados: `Category`, `Product`, `Offer`, `ClickEvent` (ver `docs/ARCHITECTURE.md`).
- Catálogo lido do banco com fallback seguro para o mock.
- Escopo de commit: `db`.

### 3.2 Tracking real de cliques — DONE

- `ClickEvent` persistido em `/api/out/[offerId]` antes do redirect (não bloqueante).
- Hash de IP com SHA-256 + `IP_HASH_SALT` (nunca IP puro) + filtro de bots.
- Pendente: painel de agregação por loja e produto.
- Escopo de commit: `tracking`.

### 3.3 Coleta de afiliados (prioridade média)

- Importação manual assistida de preços por loja.
- Futuro: integração com APIs oficiais dos programas de afiliados.
- Requisito: nunca usar scraping ou automação não oficial.

### 3.4 Evolução visual (prioridade média)

- Apresentação 3D/WebGL dos produtos.
- Imagens reais dos produtos (substituindo os SVGs do MVP).

### 3.5 Multiagente de marketing (prioridade baixa nesta fase)

- Agentes de conteúdo, curadoria e captação comercial para o SuplementAI.
- Depende de catálogo real e de volume de conteúdo.

### 3.6 Conteúdo e SEO

- Blog com guias e análises baseadas em laudos.
- Páginas de categoria indexáveis.

### 3.7 Segurança e publicação em produção — DONE

- RLS habilitado nas 4 tabelas do schema `public` (`Category`, `Product`, `Offer`, `ClickEvent`), sem policies públicas: acesso direto por `anon`/`authenticated` bloqueado, mantendo o acesso via Prisma (role `postgres`).
- Projeto Vercel `suplementai` vinculado ao repositório `DevOjr/suplementAI` (branch `main`), com deploy automático a cada push.
- Variáveis de produção e preview configuradas: `DATABASE_URL`, `DIRECT_URL`, `IP_HASH_SALT`, `NEXT_PUBLIC_SITE_URL`.
- Produção pública (SSO Protection restrita a preview): `https://suplementai-devojr.vercel.app`.
- Escopo de commit: `docs`.

---

## 4. Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Preços desatualizados | Perda de confiança | Marcar coleta manual como pendência; exibir data de coleta na Fase 2 |
| Dados mock confundidos com reais | Decisão errada do usuário | Comentário explícito no mock e aviso em `AGENTS.md` |
| Comparação injusta entre produtos não equivalentes | Curadoria ruim | Sempre exibir `servingSizeDesc` junto do custo por dose |
| Crescimento de escopo (3D, CMS, login) | Atraso do MVP | Trava de escopo em `AGENTS.md` e neste documento |

---

## 5. Pendências conhecidas

- Substituir os SVGs de produto por imagens reais.
- Construir o painel de agregação de `ClickEvent` (por loja e produto).
- Definir baseline de métricas antes de propor metas.
- Validar requisitos de disclosure de afiliado por loja.
