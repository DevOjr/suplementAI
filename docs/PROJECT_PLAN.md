# PROJECT PLAN — SuplementAI

Documento vivo de escopo e execução. Registra o que já foi **concluído**, o que está **em andamento** e o **backlog** futuro.

Última atualização: 2026-12-01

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
| 9 | Central educativa `/blog` com três agentes estruturados | DONE |
| 10 | Rota de saída `/api/out/[offerId]` (302 + `no-store`) | DONE |
| 11 | Build limpo (`npm run build`) | DONE |
| 12 | API local `/api/agents/chat` com comparação real do catálogo e fluxo de treino educativo | DONE |
| 13 | Scrollytelling 3D da metodologia com fallback e pausa fora do viewport | DONE |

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

## 6. Evolução Visual & CRO (Em Andamento — Designer_Suplementai)

Frente paralela ao Go-to-Market, conduzida **exclusivamente** pelo agente `Designer_Suplementai`, focada em conversão (CRO) e percepção de valor. Não bloqueia a Etapa 4 e não altera o escopo de domínio (centavos, `/api/out/[offerId]`, LGPD).

- Apresentação 3D/WebGL na Home com scrollytelling em três etapas: fórmula e pureza, engenharia da dose e economia comparada. A escala da cena é ilustrativa; os valores exibidos vêm do catálogo.
- O Canvas usa `dpr` limitado, renderização apenas quando a seção está próxima/visível, fallback estático e respeito a `prefers-reduced-motion`.
- Animações e microinterações de UI (`framer-motion`) para hierarquia e feedback mobile-first.
- Imagens reais dos produtos, substituindo os SVGs do MVP.
- Assets adicionais oficiais do Figma (`logo-icon.png`, `avatar-nutricao.png`, `avatar-ofertas.png`, `avatar-treino.png`) aguardam exportação: o MCP do Figma não estava disponível no ambiente desta execução. Até lá, a interface usa os PNGs de mascote já versionados, sem apresentar substitutos como exports oficiais.

Regras de implementação (alinhadas a `AGENTS.md` §3.1):

- Bibliotecas criativas de UI/3D são permitidas **exclusivamente** na camada visual sob responsabilidade do `Designer_Suplementai`.
- Todo componente que use essas bibliotecas é Client Component (`"use client"`) carregado via `next/dynamic` (`{ ssr: false }`).
- Obrigatório fallback leve, preservando performance mobile e o build SSR.
- O custo por dose continua sendo o maior destaque visual do `ProductCard`.

### 6.1 Central educativa de agentes em `/blog`

O antigo placeholder de blog foi substituído por uma central com três agentes estruturados, sem dependência de API externa:

- **Nutrição & Suplementação:** respostas educativas gerais sobre creatina, whey, pré-treino e ômega 3, com limites explícitos e orientação para procurar profissionais em questões individuais.
- **Preço & Custo por Dose:** consulta o catálogo acessível pelo servidor, usa `calculateCostPerDose` e `formatBRL`, e recomenda fichas internas em `/produtos/[slug]`. Preços e disponibilidade são apresentados como dados do catálogo, sujeitos à data de coleta e ao uso de mock.
- **Consultor de Treino:** grilling em quatro respostas (objetivo, experiência, frequência e equipamento) seguido por uma divisão geral com dias, exercícios, séries, repetições e descanso. O aviso de orientação educativa acompanha a interface e cada ficha gerada.
- **API `POST /api/agents/chat`:** valida tamanho e formato das mensagens, limita o histórico enviado e responde com `Cache-Control: no-store`. O motor local funciona sem chaves. `OPENAI_API_KEY` e `GEMINI_API_KEY` são pontos de integração futuros; atualmente nenhuma chamada é feita a esses provedores.
- **Pendência de segurança operacional:** antes de expor a rota publicamente em escala, avaliar rate limiting e monitoramento compatíveis com Vercel sem persistir IP em texto puro.

---

## 7. Backlog Fase 2

Itens aprovados fora do escopo do MVP, organizados por tema. Nenhum entra em produção sem uma etapa explícita.

### 7.1 Orquestração multiagente de marketing e conteúdo (prioridade baixa nesta fase)

- Integração futura dos agentes estruturados com um provedor de modelo (OpenAI ou Gemini), após escolha de política de privacidade, limites de custo, validação das respostas e controles de abuso.
- Agentes de conteúdo, curadoria e captação comercial continuam pendentes.
- Depende de catálogo confiável, política editorial e volume de conteúdo.

### 7.2 Blog com artigos e laudos

- Guias e análises baseadas em laudos.
- Páginas de categoria indexáveis.

### 7.3 Histórico de preços

- Persistir a evolução de `priceInCents` por oferta e exibir a variação na ficha do produto.

### 7.4 Painel de métricas

- Agregação de `ClickEvent` por loja, produto e período.

---

## 8. Itens proibidos nesta fase (trava de escopo)

- Carrinho, checkout, cupom, pagamento.
- Login, cadastro ou qualquer autenticação.
- CMS e MDX.
- Biblioteca pesada de gráficos.
- Cache distribuído, filas ou workers.
- `next/font/google` ou qualquer recurso que exija rede no `npm run build`.
- Integração automática com APIs de lojas (scraping proibido).

> Bibliotecas de UI/3D/animação **não** são proibidas: são permitidas apenas na camada visual sob supervisão do `Designer_Suplementai`, conforme `AGENTS.md` §3.1 e a Seção 6 deste plano.

---

## 9. Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Preços desatualizados | Perda de confiança | Coleta manual registrada como pendência; exibir data de coleta |
| Dados mock confundidos com reais | Decisão errada do usuário | Fallback explícito e aviso em `AGENTS.md` |
| Comparação injusta entre produtos não equivalentes | Curadoria ruim | Sempre exibir `servingSizeDesc` junto do custo por dose |
| Crescimento de escopo (CMS, login, carrinho) | Atraso da receita | Trava de escopo em `AGENTS.md` e neste documento |
| Peso e regressão de performance da camada visual (3D/animação) | Queda de conversão mobile | Bibliotecas visuais restritas ao `Designer_Suplementai`, com Client Components via `next/dynamic` e fallback leve |
| Link de afiliado placeholder em produção | Receita perdida | Etapa 4 substitui os `affiliateUrl` antes da divulgação |
| Respostas educativas interpretadas como prescrição médica ou de treino | Risco à saúde e à confiança | Avisos claros, orientação geral, sem diagnóstico e validação por profissional |
| Abuso da rota pública dos agentes | Consumo indevido de recursos | Limites de payload/histórico já aplicados; avaliar rate limiting antes de divulgação ampla |
| Assets do Figma indisponíveis no ambiente | Identidade visual inconsistente | Substituir os arquivos temporários pelos quatro exports oficiais quando o MCP/export estiver acessível |

---

## 10. Pendências conhecidas

- Substituir os SVGs de produto por imagens reais (frente Evolução Visual & CRO).
- Construir o painel de agregação de `ClickEvent` (por loja e produto).
- Definir baseline de métricas antes de propor metas.
- Validar requisitos de disclosure de afiliado por loja.
- Substituir os links de afiliado placeholder pelos reais (Etapa 4).
- Exportar pelo Figma AI Bridge os assets `logo-icon.png`, `avatar-nutricao.png`, `avatar-ofertas.png` e `avatar-treino.png` e atualizar seus usos e documentação.
- Integrar e avaliar um provedor de IA antes de descrever os agentes como modelos generativos; hoje a rota usa respostas estruturadas locais.
- Avaliar rate limiting e observabilidade da rota `/api/agents/chat` antes de tráfego público significativo.
