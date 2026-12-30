# OPERATIONS — SuplementAI

Playbook operacional. Reúne os procedimentos do dia a dia: manter o catálogo atualizado, medir cliques e publicar mudanças de domínio. Complementa `docs/ARCHITECTURE.md` (visão técnica) e `docs/PROJECT_PLAN.md` (escopo).

Última atualização: 2026-12-13

---

## 1. Atualizar preços e links de afiliados

A fonte de verdade do catálogo é o **PostgreSQL do Supabase**. Há duas formas de editar.

### 1.1 Via `prisma/seed.ts` (recomendado para mudanças versionadas)

O seed é idempotente (`upsert` por `slug` para categorias e produtos; `upsert` por `id` estável para ofertas). Editar o arquivo e rodar o seed reaplica os dados sem duplicar registros.

```bash
# 1. Editar prisma/seed.ts (nome, preço em centavos, affiliateUrl, etc.)
# 2. Aplicar no banco:
npx prisma db seed
```

Regras:

- `priceInCents` é sempre **inteiro em centavos** (ex.: R$ 54,90 → `5490`). Nunca usar decimais.
- `affiliateUrl` deve conter o link rastreável real do programa de afiliados.
- Os `id` das ofertas seguem o padrão estável `{slug-do-produto}-{loja}` (ex.: `creatina-dark-lab-300g-shopee`) e são usados pelos CTAs. Não altere um `id` sem atualizar os links correspondentes.

### 1.2 Pré-treinos reais (desde 2026-12-13)

Os 5 pré-treinos com preço coletado e link real de afiliado do Mercado Livre ficam versionados em `src/data/real-products.ts`. O catálogo já serve esses produtos no lugar dos pré-treinos de demonstração. Rodar `npx prisma db seed` persiste produtos e ofertas no banco e liga o registro de cliques (`ClickEvent`) dessas ofertas; sem o seed, a saída `/api/out/[offerId]` funciona, mas o clique não é registrado. Preço e avaliação são da coleta de 2026-12-13 e devem ser reconferidos na seleção diária. Foto: validar a URL antes de cadastrar — baixar a imagem e confirmar que é o produto; URL do mlstatic que redireciona para `img-not-available` é foto morta e não entra. Link de afiliado: conferir se o redirecionamento carrega `matt_word=suplementai` e, quando o Mercado Livre liberar a página, se título e preço batem com o anúncio coletado. Galeria: coletar todo o material do vendedor no anúncio (vídeos primeiro, depois todas as fotos, na ordem da galeria) e cadastrar em `media`/`images` do produto; a capa do card é a primeira foto validada. Vitrine: só entra produto real aprovado com link de afiliado verdadeiro; creatina, whey e qualquer mock ficam fora do site até a coleta real ser aprovada.

### 1.3 Via Prisma Studio (ajustes pontuais)

```bash
npx prisma studio   # abre a UI em http://localhost:5555
```

Abrir a tabela `Offer`, editar `priceInCents` e `affiliateUrl` e salvar. O catálogo é revalidado em até **60s** (ISR).

> Aviso: alterações pelo Prisma Studio **não** são versionadas. Mudanças duradouras devem ser refletidas em `prisma/seed.ts`.

---

## 2. Consultar métricas de cliques (`ClickEvent`)

Os cliques de saída são registrados de forma anonimizada: `ipHash` = SHA-256(salt + IP); o IP puro nunca é gravado. As consultas rodam no SQL Editor do Supabase ou via `psql` com a `DIRECT_URL`.

### 2.1 Cliques por oferta (com produto e loja)

```sql
SELECT
  o."storeName"    AS loja,
  p."name"         AS produto,
  o."priceInCents" AS preco_centavos,
  count(*)         AS cliques
FROM "ClickEvent" c
JOIN "Offer" o   ON o.id = c."offerId"
JOIN "Product" p ON p.id = o."productId"
GROUP BY 1, 2, 3
ORDER BY cliques DESC;
```

### 2.2 Cliques por loja

```sql
SELECT o."storeName" AS loja, count(*) AS cliques
FROM "ClickEvent" c
JOIN "Offer" o ON o.id = c."offerId"
GROUP BY 1
ORDER BY cliques DESC;
```

### 2.3 Cliques por origem UTM

```sql
SELECT
  coalesce(c."utmSource", '(direto)') AS origem,
  coalesce(c."utmMedium", '-')        AS midia,
  coalesce(c."utmCampaign", '-')      AS campanha,
  count(*)                            AS cliques
FROM "ClickEvent" c
GROUP BY 1, 2, 3
ORDER BY cliques DESC;
```

### 2.4 Série diária (últimos 30 dias)

```sql
SELECT date_trunc('day', c."createdAt")::date AS dia, count(*) AS cliques
FROM "ClickEvent" c
WHERE c."createdAt" >= now() - interval '30 days'
GROUP BY 1
ORDER BY 1;
```

### 2.5 Visitantes distintos por oferta

```sql
SELECT c."offerId", count(DISTINCT c."ipHash") AS visitantes
FROM "ClickEvent" c
GROUP BY 1
ORDER BY visitantes DESC;
```

> O índice `@@index([offerId, createdAt])` otimiza os cortes por oferta e período. Em bases grandes, pagine os resultados.

---

## 3. Checklist — trocar para o domínio próprio

Objetivo: mover a produção de `https://suplementai-five.vercel.app` para `https://suplementai.com.br`.

1. **Registrar** o domínio `suplementai.com.br`.
2. **Vercel → Project `suplementai` → Settings → Domains:** adicionar `suplementai.com.br` e `www.suplementai.com.br` e seguir as instruções de DNS (registro A/CNAME) no provedor do domínio.
3. Aguardar a **verificação do domínio** e o provisionamento do certificado TLS (automático na Vercel).
4. **Atualizar a variável de ambiente** `NEXT_PUBLIC_SITE_URL` para `https://suplementai.com.br` (targets `production` e `preview`) em Settings → Environment Variables.
5. **Redeploy de produção** para embutir o novo valor — variáveis `NEXT_PUBLIC_*` são resolvidas em build:
   ```bash
   git commit --allow-empty -m "🔧 chore(repo): redeploy para aplicar dominio customizado"
   git push origin main
   ```
6. **Validar:**
   - `https://suplementai.com.br` responde 200.
   - `https://suplementai.com.br/robots.txt` aponta o `sitemap` para o domínio novo.
   - `https://suplementai.com.br/sitemap.xml` lista as URLs com `https://suplementai.com.br`.
   - `https://suplementai.com.br/api/out/<offerId>` responde 302 para a loja com `Cache-Control: no-store`.
7. **Confirmar** que o domínio customizado **não** está sob SSO Protection (Settings → Deployment Protection: a proteção deve valer apenas para previews).

---

## 4. Referências

- [Arquitetura](ARCHITECTURE.md)
- [Plano do projeto](PROJECT_PLAN.md)
- [Instruções para agentes](../AGENTS.md)

## Home fechada 2026-12-29
- Hero: plano de fundo exportado direto do Figma (tags estáticas embutidas, não clicáveis), logo transparente oficial por cima, título/subtexto em código nas métricas do protótipo, sublinhado curvo de "custo" como elemento. Sem top bar no mobile.
- Comparador rápido: cards em linha clicáveis para o produto específico, selo MAIS BARATO visível, Ver tudo para /comparador, rodapé duas tags juntas com separador.
- Categorias: tags largura igual, nenhuma marcada por padrão, clique navega para /produtos filtrado; selecionada azul. Botão Comparar agora 358x43 raio 15 degradê rosa para /comparador. Indicadores escudo/loja/coração com separadores.
- Ofertas em alta: rolagem horizontal, card clica no produto específico, foto conferida no cadastro (Hórus corrigida).
- Navegação: bottom bar web mobile Início/Produtos/Comparar/Ofertas; desktop menu no topo.
