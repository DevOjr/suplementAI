---
name: commit-conventions
description: Padroniza mensagens de commit com Conventional Commits e define tipos, escopos e limites de autorização deste repositório. Invocar antes de qualquer commit, staging ou push, e ao revisar histórico.
---

# SKILL — Convenções de Commit

## 1. Propósito

Padronizar as mensagens de commit deste repositório segundo **Conventional Commits**, garantindo histórico legível, rastreável e útil para revisão e automação.

Esta Skill define o **formato** do commit. Ela **não** concede autorização para commitar.

## 2. Regra de autorização (precede o formato)

Nenhum commit, staging ou push ocorre sem autorização explícita do usuário (AGENTS.md).

- Em tarefa declarada **somente-leitura**, é proibido executar `git add`, `git commit` ou `git push`.
- A autorização geral de desenvolvimento não substitui a necessidade de aprovação a cada commit.
- Ao commitar, usar **caminhos explícitos**. Nunca `git add .` nem `git add -A`.
- Nunca usar `git push --force` em `main`.
- Não alterar configuração do Git nem normalização de fim de linha para viabilizar um commit.

## 3. Formato do cabeçalho

```text
<emoji> <tipo>(<escopo>): <assunto>

[corpo opcional]

[rodapé opcional]
```

- `<emoji>` é obrigatório, no início do cabeçalho, separado do tipo por um espaço.
- `<escopo>` é opcional.
- Um commit, uma mudança lógica. Não misturar documentação, código e configuração sem relação.

## 4. Tipos permitidos e emojis padrão

| Tipo | Emoji | Uso |
|---|---|---|
| `feat` | ✨ | Nova funcionalidade |
| `fix` | 🐛 | Correção de defeito |
| `docs` | 📝 | Apenas documentação |
| `style` | 💄 | Formatação, sem mudança de comportamento |
| `refactor` | ♻️ | Reestruturação sem alterar comportamento |
| `perf` | ⚡️ | Melhoria de desempenho |
| `test` | ✅ | Testes |
| `build` | 📦 | Build, dependências, empacotamento |
| `ci` | 👷 | Integração contínua |
| `chore` | 🔧 | Manutenção, configuração, arquivos auxiliares |
| `revert` | ⏪ | Reversão de commit anterior |

Tipos fora desta lista exigem justificativa no corpo. O emoji deve **corresponder ao tipo** — não usar emoji decorativo ou fora do mapa acima.

## 5. Escopos deste repositório

| Escopo | Abrange |
|---|---|
| `web` | Aplicação Next.js: páginas, rotas e layout (`src/app/`) |
| `ui` | Componentes de interface e design system (`src/components/`) |
| `catalog` | Domínio de catálogo: tipos, dados e regras de preço (`src/types/`, `src/data/`, `src/lib/`) |
| `tracking` | Redirecionamento de saída e mensuração de cliques (`src/app/api/out/`) |
| `db` | Prisma: schema, migrations e seeds (`prisma/`) |
| `docs` | `docs/` e `README.md` |
| `skills` | `.agents/skills/` |
| `agents` | `AGENTS.md` |
| `repo` | Estrutura geral, `.gitignore`, configuração de build |

Um escopo novo deve ser registrado nesta tabela antes de ser usado.

Exemplo de uso do escopo `catalog`: `✨ feat(catalog): adicionar cálculo de custo por dose`.

## 6. Regras do assunto

- Idioma: **português brasileiro** para o texto do assunto e do corpo. Os **tipos e escopos** permanecem em inglês, por serem palavras-chave da convenção.
- Modo imperativo: "adicionar", "corrigir", "atualizar". Não "adicionado" nem "adiciona".
- Minúscula inicial, exceto nomes próprios.
- Sem ponto final.
- Máximo de 72 caracteres na linha do cabeçalho.
- Descrever o **motivo**, não a mecânica do diff.

## 7. Corpo e rodapé

**Corpo** (opcional): usar quando o cabeçalho não bastar. Explique o porquê, consequências e limitações. Linhas de até 72 caracteres. Separado do cabeçalho por uma linha em branco.

**Rodapé** (opcional):

```text
BREAKING CHANGE: <descrição da quebra>
Refs: #<id>
```

Usar `BREAKING CHANGE` quando houver incompatibilidade que exija ação.

## 8. Exemplos

### Conforme

```text
📝 docs: criar plano do projeto e arquitetura do MVP
```

```text
📝 docs(catalog): documentar modelagem de produto e oferta
```

```text
🔧 chore(skills): padronizar escopos de commit do repositório
```

```text
✨ feat(web): adicionar catálogo de produtos com filtro por categoria

Implementa a rota /produtos com busca, filtro por categoria e
ordenação por custo por dose, preço total e avaliação.
```

### Não conforme

```text
Atualizações
```
Motivo: sem emoji, sem tipo e assunto vago.

```text
📝 docs: criar plano do projeto e arquitetura do MVP.
```
Motivo: ponto final no assunto.

```text
✨ feat: implementar catálogo e corrigir cálculo de preço e ajustar README
```
Motivo: agrupa mudanças não relacionadas; deve virar commits separados.

```text
📁 Config : Commit com nova estrutura inicial
```
Motivo: `Config` não é tipo válido, o emoji não corresponde a nenhum tipo do mapa e há espaço antes dos dois-pontos.

```text
🆕 docs: criar guia de instalação
```
Motivo: emoji fora do mapa padrão. Para `docs`, usar 📝.

## 9. Checklist antes de commitar

1. Autorização explícita do usuário obtida.
2. Alterações pertencem a uma única mudança lógica.
3. Nenhum segredo, credencial ou `.env` incluído.
4. Caminhos adicionados de forma explícita.
5. `git diff --cached --name-status` contém exatamente os arquivos pretendidos.
6. `git diff --cached --check` sem erros de whitespace.
7. Mensagem obedece ao formato desta Skill, incluindo o emoji do tipo.
8. Árvore sem alterações não intencionais.

## 10. Push

- Executar apenas com autorização explícita.
- Identificar remoto e branch antes.
- Nunca `--force` em `main`.
- Se o push exigir merge, rebase ou resolução de divergência, **interromper e reportar**.
- Aviso isolado sobre movimentação ou remoção de arquivo temporário interno de `.git/` não bloqueia automaticamente a operação quando o comando Git termina normalmente e o repositório permanece operacional.
- Antes de prosseguir, verificar se há processo Git concorrente ou bloqueio ativo. Interromper diante de erro efetivo, bloqueio ativo, concorrência ou falha nas verificações; não manipular manualmente arquivos internos, restaurar itens da Lixeira ou alterar configurações para ocultar avisos.

## 11. O que não fazer

- Não commitar sem autorização.
- Não usar emoji fora do mapa da seção 4, nem emoji decorativo.
- Não agrupar mudanças não relacionadas no mesmo commit.
- Não descrever o diff linha a linha; descrever a intenção.
- Não usar `reset`, `restore`, `clean` ou `checkout` para "resolver" divergências sem autorização.
