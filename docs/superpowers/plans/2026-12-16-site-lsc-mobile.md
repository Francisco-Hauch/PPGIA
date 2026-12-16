# site-lsc — adaptação para celular — Plano

**Objetivo:** deixar o site legível e fácil de usar num celular (360–430 px de largura), sem mudar o visual no desktop.

**Escopo:** só CSS em `site-lsc/src/styles/` e o `Header.tsx` (menu). Dados, rotas e i18n ficam como estão.

## Diagnóstico (por que no celular está tudo "achatado" e pequeno)

1. **O `zoom: 0.8` também vale no celular** (`base.css`, `html { zoom: var(--zoom) }`). Num iPhone de 390 px, o layout é montado em 487 px e encolhido: o texto do corpo fica com ~13,6 px, os rótulos mono (13 px) com ~10 px e as tags (12 px) com ~9,6 px. Botões e pills ficam abaixo de 44 px de altura, que é o mínimo confortável para o toque.
2. **As media queries não batem com o layout.** Elas medem a tela real (390 px), mas o conteúdo é montado em 487 px. Por isso os breakpoints disparam "fora de hora".
3. **O cabeçalho fixo ocupa um quarto da tela.** O logo, o nome e 7 links + PT/EN quebram em 3–4 linhas de 52 px dentro de um `position: sticky`: fica uns 200 px fixos no topo de uma tela de ~750 px.
4. **Os espaçamentos são de desktop:** `.cell` com 32 px, `.box-p` com 36/40 px, `.about-text`/`.contact` com gap de 56 px, `#conteudo` com 96 px embaixo, `.pt56`/`.mt56` entre as seções. No celular isso vira mais espaço vazio do que conteúdo.
5. **Algumas grades ficam apertadas:** `.contact-list` (coluna de 180 px), `.row.ds-row`, `.row.link-row`, `.fact` (rótulo e valor lado a lado) e `.pub-side`.
6. **Títulos grandes:** os mínimos dos `clamp()` (`.home-h1` 52 px, `.h1`/`.pj-h1` 48 px, `.total-n` 72 px) fazem palavras longas em PT ("Desenvolvimento", "Reconhecimento") estourarem a largura.

## Tarefas

### 1. Escala: zoom só no desktop
- [ ] Em `tokens.css`, `--zoom: 1` por padrão e `--zoom: 0.8` só em `@media (min-width: 1024px)`. `.app { min-height }` já usa `var(--zoom)` e continua correto.
- [ ] Assim as media queries abaixo de 1024 px voltam a bater com o layout real.

### 2. Cabeçalho com menu recolhível (≤ 900 px)
- [ ] `Header.tsx`: botão "Menu" (☰, `aria-expanded`, `aria-controls`) ao lado da marca. Ele abre a `nav` como uma lista vertical em tela cheia, abaixo da barra. Fecha ao trocar de rota (`useLocation`) e com Esc.
- [ ] A barra fica com ~60 px: logo de 40 px, só o nome do grupo e o `brand-sub` escondido.
- [ ] Links do menu com 52 px de altura, um por linha. PT/EN no fim da lista com alvos de 44 px.
- [ ] Sem JS (HTML pré-renderizado), a nav continua visível: o menu recolhido só entra depois da hidratação (`useHydrated`), para não esconder a navegação.
- [ ] Ajustar `.sticky { top }` e `.anchor { scroll-margin-top }` para a altura nova da barra.

### 3. Tipografia mobile (≤ 640 px)
- [ ] Corpo com 16 px. Rótulos `.k` e `.tg` com no mínimo 12 px.
- [ ] Baixar o mínimo dos títulos: `.home-h1`/`.h1`/`.pj-h1`/`.nf-h1` para ~36–40 px, `.pub-h1`/`.sr-h1` para ~30 px e `.total-n` para ~56 px. `.stat-n` para ~36 px.
- [ ] Os textos de 20–24 px (`.t21`, `.t22`, `.t24`, `.lead`, `.about-text p`, `.box-p`, `.contact-cta p`, `.pub-t`) para 17–19 px.
- [ ] `overflow-wrap: anywhere; hyphens: auto` nos títulos (o `lang` do `<html>` já está certo).

### 4. Espaçamento (≤ 640 px)
- [ ] Variáveis de espaço: `--pad` (cell/box) de 32 px → 20 px; seções `.pt56`/`.mt56` → 32 px; `.mt40`/`.mt48` → 28 px; `#conteudo` com 56 px embaixo.
- [ ] `.bar` com padding de 16/20 px e `h2` com 22 px. `.box-p`, `.cell`, `.cell-body`, `.row`, `.fact`, `.pub-fact`, `.repo`, `.ds-body`, `.cta-box`, `.sr-project-body`, `.hero-main`, `.home-hero-text`, `.pj-head` e `.pub-head` com padding de 20 px.
- [ ] Gaps de `.about-text`, `.contact` e `.split` de 56/40 px → 24 px.
- [ ] `.wrap` com 16 px nas laterais.

### 5. Grades e linhas (≤ 640 px)
- [ ] `.contact-list > div`: uma coluna (rótulo em cima do valor).
- [ ] `.stats`: continua em 2 colunas, com padding menor no `.stat`.
- [ ] `.home-hero-photo`: altura de ~240 px. `.pj-img`: ~220 px. `.plogo`: 120 px. `.partner-cells` com mínimo de 140 px (2 por linha).
- [ ] `.row.ds-row` e `.row.link-row`: a seta vai para o canto. `.fact` empilha quando o valor é longo (`flex-wrap`).
- [ ] `.pub-side`: em linha e com quebra. `.pub-facts` com mínimo de 140 px (2 colunas).
- [ ] `.traj-row`, `.row.alum` e `.row.sr-project` já empilham. Só conferir o padding.

### 6. Toque e controles
- [ ] `.pl` (filtros), `.mb` (botões pequenos), `.lang a` e `.crumbs a` com área de toque de 44 px.
- [ ] Grupos de `.pills` com muitas opções (linha de pesquisa, tipo de publicação): rolagem horizontal numa linha (`overflow-x: auto`, `scroll-snap`) em vez de 3–4 linhas quebradas.
- [ ] `.btns`: botões com largura total e empilhados abaixo de 420 px.
- [ ] `.srch`: input de 52 px de altura e 16 px de fonte (evita o zoom automático do iOS no foco). O botão "Buscar" vira só o ícone/seta.
- [ ] `.bib` com 12 px de fonte (continua com rolagem horizontal).
- [ ] Efeitos de hover (`scale`, `translateX` da seta) só com `@media (hover: hover)`, para não "grudarem" depois do toque.

### 7. Verificação
- [ ] `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`.
- [ ] Teste do Header: o botão abre e fecha o menu, `aria-expanded` muda, e trocar de rota fecha o menu.
- [ ] Prints em 375×812 e 414×896 (Chrome, modo dispositivo) das 11 páginas: Início, Pesquisadores, Perfil, Projetos, Projeto, Publicações, Publicação, Datasets, Software, Busca e 404, em PT e EN.
- [ ] Sem rolagem horizontal da página (`document.documentElement.scrollWidth <= innerWidth`) em todas elas.
- [ ] Desktop (1440 px e 1920 px) igual ao de antes: comparar os prints.
- [ ] Commit, push em `main` e acompanhar o deploy do GitHub Pages.

## Ordem sugerida
1 → 2 → 3/4 (juntos, num único bloco `@media (max-width: 640px)` no fim do `lsc.css`) → 5 → 6 → 7. A tarefa 1 sozinha já resolve a maior parte do problema do "pequeno demais". As outras são acabamento.
