# Sites do Grupo — versões "Padrão" e "LSC" — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir dois projetos independentes, `site-padrao/` e `site-lsc/`, cada um implementando em React + TypeScript uma das duas versões visuais criadas no Claude Design, com as 11 páginas, os mesmos dados (SQLite) e o mesmo comportamento, para o coordenador escolher uma.

**Architecture:** Cada projeto é autocontido: `data/*.sql` → `scripts/build-data.ts` (node:sqlite, valida e exporta `src/generated/data.json`) → React Router 7 em *framework mode* com `ssr: false` + `prerender` (um HTML por rota) → `build/client` publicado no GitHub Pages. O `site-padrao` é construído primeiro; o `site-lsc` é uma cópia que troca apenas `src/styles/`, `src/components/` e o markup de `src/routes/`, mantendo `data/`, `scripts/`, `src/lib/` e `src/i18n/` idênticos.

**Tech Stack:** Node 24 (`node:sqlite`), Vite, React 19, React Router 7 (framework mode), TypeScript strict, CSS puro (sem Tailwind — os designs já vêm em CSS com classes), `@fontsource/*` para fontes self-hosted, Vitest, ESLint + Prettier, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-09-site-grupo-pesquisa-design.md` (+ seção 12.1) e os designs em `design/claude-design/*.dc.html` (referência visual; `X.dc.html` = Padrão, `XLSC.dc.html` = LSC). Visão geral: https://claude.ai/artifact/J5d89K9gcRaXCkAzeJPiBj

## Global Constraints

- Sem servidor e sem banco em produção; tudo pré-renderizado em HTML estático.
- Bilíngue: rotas `/pt/...` e `/en/...`; `/` redireciona para `/pt/`. Campo `_en` vazio → mostra `_pt`.
- Slugs iguais nos dois idiomas; só o prefixo muda.
- `.db` gerado não é versionado; fonte da verdade = `data/schema.sql` + `data/seed/*.sql`.
- O build falha em: FK inválida, slug duplicado, campo `_pt` obrigatório vazio, imagem referenciada inexistente em `public/`.
- Pesquisador nunca é apagado: trajetória em `vinculos`; egresso = nenhum vínculo com `ano_saida IS NULL`.
- Animações: `rise` (fade + subida 12–14px, 0,5–0,6s, `cubic-bezier(.4,0,.2,1)`), cards `.lift` (−4px + sombra, 0,25s), imagem `.zoom` (scale 1.04, 0,4s); tudo desligado com `prefers-reduced-motion: reduce`.
- Textos entre `[colchetes]` nos designs são pendências do comitê: entram no seed como estão. Conteúdo "Exemplo" (Leo, Eduardo, Cata-Canecas…) vira seed de exemplo.
- Fontes self-hosted (nenhuma chamada a Google Fonts). Padrão: Source Serif 4, Inter, JetBrains Mono. LSC: Inter, JetBrains Mono.
- 11 páginas por versão: Início, Pesquisadores, Perfil, Projetos, Projeto, Publicações, Publicação, Datasets, Software, Busca, 404. (`Home05Carrossel.dc.html` foi uma direção anterior e não entra.)
- `base` configurável por `BASE_PATH` (GitHub Pages em `/<repo>/`).

## Review Focus

1. Recarregar uma rota interna no GitHub Pages sob `BASE_PATH=/site-padrao/` → página carrega (HTML pré-renderizado existe e links usam a base). Teste: Task 4, `build-output.test.ts`.
2. Página em inglês com campo `_en` vazio → mostra o português, sem buraco. Teste: Task 3, `t()`/`pick()`.
3. Busca sem acento/caixa (`teleoperacao`) encontra `Teleoperação`. Teste: Task 3, `search.test.ts`.
4. Publicação sem DOI/PDF/código → botões correspondentes não aparecem; Scholar meta só com o que existe. Teste: Task 7.
5. Pessoa PIBIC→Mestrado aparece uma vez, no nível atual, com trajetória em ordem; quem não tem vínculo aberto aparece só em Egressos. Teste: Task 3, `people.test.ts`.

---

## File Structure (cada projeto)

```
site-padrao/
  package.json  tsconfig.json  vite.config.ts  react-router.config.ts  eslint.config.js  .prettierrc
  data/schema.sql
  data/seed/01_grupo.sql … 12_noticias.sql      # um arquivo por tabela
  scripts/build-data.ts                           # SQL → SQLite → validação → src/generated/data.json
  scripts/postbuild.ts                            # copia 404, gera / redirect
  src/generated/data.json                         # gerado (gitignored)
  src/lib/types.ts        # tipos das entidades (espelho do schema)
  src/lib/data.ts         # acesso: getGroup, getPeople, getPerson(slug), getProjects, …
  src/lib/people.ts       # currentLevel, isAlumni, groupByLevel, trajectory
  src/lib/search.ts       # normalize, searchAll(q)
  src/lib/bibtex.ts       # toBibtex(pub), downloadBib
  src/lib/format.ts       # authorsLine, monthYear
  src/i18n/pt.ts en.ts index.ts   # UI strings tipadas; useLang(), t(), pick(obj,'titulo')
  src/hooks/useReveal.ts useCountUp.ts
  src/root.tsx  src/routes.ts
  src/routes/home.tsx people.tsx person.tsx projects.tsx project.tsx
             publications.tsx publication.tsx datasets.tsx software.tsx search.tsx not-found.tsx redirect.tsx
  src/components/   Header Footer LangSwitch Breadcrumb ProjectCard PubRow Tag Pill BtnArrow …
  src/styles/tokens.css base.css components.css pages/*.css
  tests/…
```

Raiz: `D:\PPGIA` vira repositório git; `.github/workflows/deploy.yml` publica a versão escolhida (por input `site`).

---

### Task 1: Repositório + scaffold do `site-padrao`

**Files:** Create `D:\PPGIA\.gitignore`, `site-padrao/{package.json,tsconfig.json,vite.config.ts,react-router.config.ts,eslint.config.js,.prettierrc,src/root.tsx,src/routes.ts,src/routes/home.tsx}`, `site-padrao/tests/smoke.test.ts`

**Interfaces:** Produces scripts `npm run data`, `npm run dev`, `npm run build` (= data → react-router build → postbuild), `npm test`, `npm run lint`, `npm run typecheck`.

- [ ] Step 1: `git init` em `D:\PPGIA`; `.gitignore` com `node_modules/`, `build/`, `*.db`, `src/generated/`, `.react-router/`.
- [ ] Step 2: Criar o projeto com `npx create-react-router@latest site-padrao --template remix-run/react-router-templates/minimal --no-git-init --install` (ou equivalente manual), remover Tailwind se vier; `react-router.config.ts` com `ssr: false`, `prerender: true` provisório, `basename: process.env.BASE_PATH ?? "/"`; `vite.config.ts` com `base` igual.
- [ ] Step 3: Instalar dev deps: `vitest`, `@fontsource/inter`, `@fontsource/source-serif-4`, `@fontsource/jetbrains-mono`, `tsx`. TS `strict: true`.
- [ ] Step 4: Teste `smoke.test.ts`: `expect(1+1).toBe(2)` só para validar o runner. Run `npm test` → PASS.
- [ ] Step 5: `npm run build` → existe `build/client/index.html`. Commit `chore: scaffold site-padrao`.

### Task 2: Camada de dados (schema, seed, build-data com validação)

**Files:** Create `data/schema.sql`, `data/seed/*.sql`, `scripts/build-data.ts`, `tests/build-data.test.ts`

**Interfaces:** Produces `buildData(opts: { schema: string; seedDir: string; publicDir: string }): DataBundle` (exportada para teste) e o arquivo `src/generated/data.json` com shape `DataBundle` (definido em `src/lib/types.ts`, Task 3 — criar o tipo já nesta task).

Tabelas (colunas `_pt/_en` para texto traduzível):
- `grupo`(1 linha): sigla, nome_pt/en, universidade, departamento, programa, email, sala, ano_fundacao, github_url, atualizado_pt/en, tagline_pt/en, sobre_pt/en, missao_pt/en, palavras_chave_pt/en, foto_hero, foto_equipe
- `linhas_pesquisa`: id, slug, titulo_pt/en, descricao_pt/en, ordem
- `pesquisadores`: id, slug, nome, foto, email, lattes, orcid, github, scholar, bio_pt/en, linha_id, destino_pt/en
- `vinculos`: id, pesquisador_id, nivel CHECK IN ('coordenacao','pos_doc','doutorado','mestrado','pibic','colaborador'), ano_entrada, ano_saida NULL, descricao_pt/en
- `projetos`: id, slug, titulo_pt/en, resumo_pt/en, descricao_pt/en, imagem, status CHECK IN ('andamento','concluido'), linha_id, ano_inicio, destaque INT, ordem
- `projeto_pesquisadores`: projeto_id, pesquisador_id, papel_pt/en
- `repositorios`: id, slug, nome, titulo_pt/en, descricao_pt/en, url, docs_url, tipo CHECK IN ('ferramenta','guia','codigo_artigo'), linguagem, licenca, projeto_id NULL, pesquisador_id NULL
- `publicacoes`: id, slug, titulo, autores, veiculo, ano, tipo CHECK IN ('periodico','conferencia','capitulo','tese','dissertacao','tcc','outro'), resumo_pt/en, doi, url_pdf, url_codigo, bibtex, projeto_id NULL
- `publicacao_pesquisadores`: publicacao_id, pesquisador_id
- `datasets`: id, slug, nome, descricao_pt/en, url_download, url_repo, licenca, formato, tamanho, ano, projeto_id NULL, exemplo INT
- `dataset_pesquisadores`: dataset_id, pesquisador_id
- `noticias`: id, slug, data (ISO), tag_pt/en, titulo_pt/en, resumo_pt/en, imagem, url
- `parceiros`: id, nome, logo, url, ordem

Seed = conteúdo dos designs (`Inicio`, `Perfil`, `Projeto`, `Publicacoes`, `Datasets`, `Software`): 3 linhas (Robótica, Visão computacional, Navegação), Leo/Eduardo (PIBIC→Mestrado no Leo), Edvaldo, Luiz, Fulano, Ciclana, Beltrano, Fulana, [Coordenação]; 6 projetos (3 reais de exemplo + 3 `[Projeto N]`); 7 publicações; 3 datasets; 6 repositórios; 3 notícias; 6 parceiros. Imagens ausentes ficam `NULL` (o front mostra o placeholder do design).

- [ ] Step 1: Testes em `tests/build-data.test.ts` usando um seed mínimo em `tests/fixtures/`:
  - `it("exports all tables")` → `bundle.projetos.length === 1`, `bundle.grupo.sigla === "GP"`.
  - `it("fails on bad foreign key")` → fixture com `projeto_pesquisadores` apontando para id 99 → `expect(() => buildData(...)).toThrow(/FOREIGN KEY/)`.
  - `it("fails on duplicate slug")` → `toThrow(/UNIQUE/)`.
  - `it("fails on empty required _pt")` → `titulo_pt = ''` → `toThrow(/titulo_pt/)` (via `CHECK(length(titulo_pt) > 0)`).
  - `it("fails on missing image")` → `foto = 'img/nao-existe.jpg'` → `toThrow(/img\/nao-existe.jpg/)`.
  - `it("warns on empty _en")` → `console.warn` chamado com o campo.
- [ ] Step 2: `npx vitest run tests/build-data.test.ts` → FAIL.
- [ ] Step 3: Implementar `buildData` com `new DatabaseSync(':memory:')`, `PRAGMA foreign_keys=ON`, `exec(schema)`, `exec` de cada seed em ordem alfabética, `SELECT *` por tabela, verificação de imagens com `fs.existsSync(path.join(publicDir, file))`. CLI no fim do arquivo grava `src/generated/data.json`.
- [ ] Step 4: Testes PASS; `npm run data` gera o JSON com o seed real. Commit `feat(data): schema, seed e build-data validado`.

### Task 3: Biblioteca de domínio + i18n

**Files:** Create `src/lib/{types,data,people,search,bibtex,format}.ts`, `src/i18n/{pt,en,index}.ts`, `tests/{people,search,bibtex,i18n,format}.test.ts`

**Interfaces (Produces):**
- `type Lang = 'pt' | 'en'`; `pick<T>(row: T, field: string, lang: Lang): string` (cai no `_pt` se `_en` vazio)
- `useLang(): { lang: Lang; t: (key: keyof typeof pt) => string; href: (path: string) => string }` (lê `:lang` da rota; `href('/projetos')` → `/en/projetos`)
- `data.ts`: `getGroup()`, `getLines()`, `getPeople()`, `getPerson(slug)`, `getProjects()`, `getProject(slug)`, `getPublications()`, `getPublication(slug)`, `getDatasets()`, `getRepos()`, `getNews()`, `getPartners()`, `getStats(): {pessoas, projetos, publicacoes, ano}`; relações resolvidas: `projectTeam(id)`, `projectRepos(id)`, `projectPubs(id)`, `projectDatasets(id)`, `personProjects(id)`, `personPubs(id)`, `pubMembers(id)`
- `people.ts`: `currentLink(personId): Vinculo | undefined`, `isAlumni(personId): boolean`, `trajectory(personId): Vinculo[]` (ordem por `ano_entrada`), `groupByLevel(): Record<Nivel, Pessoa[]>` (ordem coordenacao → pos_doc → doutorado → mestrado → pibic → colaborador; nome A–Z)
- `search.ts`: `normalize(s): string` (NFD sem diacríticos, minúsculo); `searchAll(q, lang): { pessoas, projetos, publicacoes, datasets }`
- `bibtex.ts`: `toBibtex(pub): string` (usa `pub.bibtex` se existir; senão gera `@article`/`@inproceedings` conforme tipo); `bibFilename(pub) = \`${pub.slug}.bib\``
- `format.ts`: `authorsParts(pub): { member?: Pessoa; rest: string }` (primeiro membro do grupo destacado como no design), `formatDate(iso, lang)` → `12 dez 2026` / `Dec 12, 2026`

- [ ] Step 1: Testes:
  - `people`: Leo tem 2 vínculos → `trajectory` = [pibic 2022–2023, mestrado 2024–null]; `currentLink(leo).nivel === 'mestrado'`; pessoa só com vínculo fechado → `isAlumni === true` e ausente de `groupByLevel()`.
  - `search`: `searchAll('teleoperacao','pt').projetos[0].slug === 'teleoperacao'`; `searchAll('EDUARDO','pt').pessoas.length === 1`; `searchAll('','pt')` → tudo vazio.
  - `i18n`: `pick({titulo_pt:'A', titulo_en:''},'titulo','en') === 'A'`; chaves de `en` = chaves de `pt` (checagem de tipo + teste `Object.keys` iguais).
  - `bibtex`: publicação tipo periodico sem `bibtex` → começa com `@article{` e contém `doi = {10.0000/exemplo.2026}`.
  - `format`: `formatDate('2026-12-12','pt') === '12 dez 2026'`.
- [ ] Step 2: FAIL. Step 3: implementar. Step 4: PASS. Commit `feat(lib): domínio, busca, bibtex e i18n`.

### Task 4: Rotas, layout, prerender, base path e 404

**Files:** Create `src/routes.ts`, `src/root.tsx`, `src/routes/{redirect,not-found}.tsx`, `src/components/{Header,Footer,LangSwitch,Breadcrumb}.tsx`, `src/styles/{tokens,base,components}.css`, `scripts/postbuild.ts`, `react-router.config.ts`, `tests/build-output.test.ts`

**Interfaces:** Rotas (`:lang` = `pt|en`): `/` (redirect), `/:lang`, `/:lang/pesquisadores`, `/:lang/pesquisadores/:slug`, `/:lang/projetos`, `/:lang/projetos/:slug`, `/:lang/publicacoes`, `/:lang/publicacoes/:slug`, `/:lang/datasets`, `/:lang/software`, `/:lang/busca`, `*` (404). `prerender()` devolve todas as combinações a partir de `data.json`. Header/Footer seguem `Inicio.dc.html` (header translúcido com blur, nav `.navl` com `.on` + sublinhado, botão busca, PT|EN); `LangSwitch` troca o prefixo mantendo o resto do caminho.

- [ ] Step 1: Teste `build-output.test.ts` (roda após `BASE_PATH=/site-padrao/ npm run build` no `globalSetup`): existem `build/client/pt/index.html`, `en/projetos/teleoperacao/index.html`, `404.html`; `index.html` contém `/site-padrao/pt/`; `pt/index.html` tem `<html lang="pt-BR">` e `en/index.html` tem `lang="en"`.
- [ ] Step 2: FAIL. Step 3: implementar; `postbuild.ts` copia o HTML pré-renderizado da rota 404 para `build/client/404.html`. `tokens.css` com as variáveis do Padrão (`--bg:#FCFCFA; --ink:#1C1917; --muted:#57534E; --line:#E7E5E4; --acc:#7D0126; --acc-soft:#FBF1F3; --acc-line:#EBC7CF; --acc-deep:#4E0017`), fontes e keyframes `rise`/`fade`; `components.css` traz as classes do design (`.rv .d1–.d5 .lift .zoom .btn-o .btn-f .btn-s .chip-v .chip-w .mini .tag .pill .navl .sec-h`) copiadas do `<style>` dos `.dc.html`.
- [ ] Step 4: PASS. Commit `feat(app): rotas bilíngues, layout e prerender`.

### Task 5: Páginas Início, Pesquisadores e Perfil (Padrão)

**Files:** Create `src/routes/{home,people,person}.tsx`, `src/components/{ProjectCard,PubRow,NewsCard,PersonCard,StatGrid,Tag}.tsx`, `src/hooks/{useReveal,useCountUp}.ts`, `src/styles/pages/{home,people,person}.css`, `tests/pages.test.tsx`

Fidelidade: markup e CSS portados de `Inicio.dc.html`, `Pesquisadores.dc.html`, `Perfil.dc.html` (estilos inline viram classes no CSS da página). `useReveal` aplica `.rv` quando o elemento entra na tela (IntersectionObserver; sem observer ou reduced-motion → visível direto). `useCountUp(n)` anima os números do StatGrid.

- [ ] Step 1: Testes (Vitest + `@testing-library/react` + `createRoutesStub`): Início mostra `getGroup().sigla`, 3 linhas, 3 notícias, 6 parceiros e o stat `pesquisadores` = `getStats().pessoas`; Pesquisadores agrupa por nível com seção "Egressos"; Perfil do Leo mostra "Do PIBIC ao mestrado"-style trajetória com 2 itens, 2 projetos e 2 publicações; em `/en/...` os rótulos vêm de `en.ts`.
- [ ] Step 2: FAIL. Step 3: implementar. Step 4: PASS + `npm run dev` e comparação visual lado a lado com o `.dc.html`. Commit `feat(padrao): início, pesquisadores e perfil`.

### Task 6: Projetos e Projeto (Padrão)

**Files:** Create `src/routes/{projects,project}.tsx`, `src/components/{Pill,RepoCard,DatasetRow,FactSheet}.tsx`, `src/styles/pages/{projects,project}.css`, testes em `tests/pages.test.tsx`

Projetos: filtros em pílulas por linha e situação (estado na URL `?linha=&status=`), contador `06 projetos`, mensagem "Nenhum projeto com esses filtros." Projeto: descrição, repositórios dos alunos (nome, url curta, linguagem, "Abrir repositório"), publicações, datasets, aside Equipe + Ficha (linha, situação, início, nº publicações, nº datasets).

- [ ] Step 1: Testes: filtro `status=concluido` → só "Robô Cata-Canecas"; filtro sem resultado mostra a mensagem; Teleoperação lista 2 repositórios e 2 publicações e Ficha "Início 2024".
- [ ] Step 2–4: FAIL → implementar → PASS. Commit `feat(padrao): projetos`.

### Task 7: Publicações e Publicação (Padrão)

**Files:** Create `src/routes/{publications,publication}.tsx`, `src/components/{CiteBox}.tsx`, `src/styles/pages/{publications,publication}.css`, testes

Publicações: busca por texto (normalize), pílulas por tipo com contagem, agrupado por ano (coluna 160px), botões DOI/PDF/Código só quando existe o campo, "Citar · BibTeX" expande o BibTeX com "Copiar BibTeX" (`navigator.clipboard`) e "Baixar .bib" (Blob). Publicação: `meta` Scholar via `export const meta` — `citation_title`, um `citation_author` por autor, `citation_publication_date`, `citation_journal_title` ou `citation_conference_title`, `citation_doi`, `citation_pdf_url` (só os que existem).

- [ ] Step 1: Testes: busca `haptico` → 1 resultado; tipo `conferencia` → contagem certa; pub sem `url_codigo` não renderiza "Código"; `meta()` da pub sem PDF não contém `citation_pdf_url`; `meta()` contém 3 `citation_author`.
- [ ] Step 2–4. Commit `feat(padrao): publicações e scholar meta`.

### Task 8: Datasets, Software, Busca e 404 (Padrão)

**Files:** Create `src/routes/{datasets,software,search,not-found}.tsx`, `src/styles/pages/{datasets,software,search,not-found}.css`, testes

Datasets: destaque do primeiro (Edvaldo + Luiz), cards com licença/formato/tamanho, selo "exemplo", bloco "Tem um dataset para publicar?". Software: pílulas por tipo (Ferramenta de coleta / Guia / Código de artigo), link da organização GitHub, cards com linguagem, licença, "Abrir no GitHub"/"Documentação". Busca: `?q=` lido no cliente, pílulas Tudo/Pesquisadores/Projetos/Publicações/Datasets com contagens, seções de resultado. 404: busca + "Voltar ao início" + "Ver publicações".

- [ ] Step 1: Testes: Software filtro `guia` → só "Uso do CIMO"; Busca com `?q=teleoperacao` mostra 1 projeto e ≥2 publicações; 404 renderiza os dois botões.
- [ ] Step 2–4. Commit `feat(padrao): datasets, software, busca e 404`.

### Task 9: `site-lsc` — cópia e reestilização

**Files:** Copy `site-padrao/` → `site-lsc/` (sem `node_modules`, `build`); Modify `src/styles/*`, `src/components/*`, markup de `src/routes/*`; `package.json` `name: site-lsc`.

Padrão LSC (de `*LSC.dc.html`): fundo `#FBF8F3` com grade 16px (`linear-gradient(rgba(27,34,44,.07) 1px, transparent 1px)` nos dois eixos), texto `#1B222C`, destaque vinho `#781D32`, rosa `#E3A3B4`, apoio `#D3CFD6` e `#262F3B`; header escuro `#1B222C` de 92px com logo redondo e nav mono em caixa alta (`.nav a.on` fundo vinho); caixas com borda 1px `#1B222C` sem raio (`.box`, `.bar`, `.cells/.cell`); botões `.b1/.b2` mono caixa alta com preenchimento da esquerda; `rise` de 12px/0,5s. `data/`, `scripts/`, `src/lib/`, `src/i18n/`, `src/hooks/` e todos os testes não mudam.

- [ ] Step 1: Copiar; `npm ci && npm test` → PASS (testes de comportamento valem para as duas versões; ajustar apenas seletores que dependam de classe).
- [ ] Step 2: Reescrever tokens + componentes + markup página a página seguindo cada `XLSC.dc.html`; `npm test` PASS após cada página.
- [ ] Step 3: `BASE_PATH=/site-lsc/ npm run build` PASS + comparação visual com os `.dc.html`. Commit `feat(lsc): versão LSC das 11 páginas`.

### Task 10: CI/deploy e documentação para o comitê

**Files:** Create `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `README.md`, `site-padrao/CONTRIBUTING.md`, `site-lsc/CONTRIBUTING.md`

- `ci.yml`: em PR, matriz `site: [site-padrao, site-lsc]` → `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
- `deploy.yml`: `workflow_dispatch` com input `site` (padrão `site-padrao`) + push na `main`; `BASE_PATH=/${{ github.event.repository.name }}/`; `actions/upload-pages-artifact` de `<site>/build/client`; `actions/deploy-pages`.
- `README.md`: o que é cada pasta, como rodar (`npm ci && npm run dev`), print das duas Home, e "após a escolha do coordenador, apagar a outra pasta e fixar o input do deploy".
- `CONTRIBUTING.md`: fluxo semestral e um `INSERT` de exemplo por tabela (incluindo encerrar vínculo e abrir outro).

- [ ] Step 1: `npx --yes @action-validator/cli .github/workflows/*.yml` (ou `actionlint` se disponível) sem erros.
- [ ] Step 2: Rodar a sequência do `ci.yml` localmente nos dois sites → tudo PASS. Commit `ci: build, testes e deploy no GitHub Pages`.
