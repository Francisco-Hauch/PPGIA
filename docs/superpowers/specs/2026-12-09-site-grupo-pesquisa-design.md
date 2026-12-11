# Site do Grupo de Pesquisa — Design

Data: 2026-12-09 · Status: rascunho para aprovação

## 1. Intenção e porquê

O grupo precisa de um site que seja **vitrine e repositório** da sua produção: apresentar o grupo e suas linhas de pesquisa, mostrar quem são os pesquisadores, e servir de "página principal" de cada projeto, apontando para os repositórios git individuais de cada aluno (ex.: projeto *teleop* → git do artigo do Leo e git do artigo do Eduardo). Publicações e datasets também ganham páginas próprias, como é comum em sites de laboratórios.

Cada aluno mantém o git da sua parte; o site **não hospeda código de pesquisa**, apenas descreve e aponta.

## 2. Objetivos

- Páginas: Home, Pesquisadores, Projetos (lista + página de cada projeto), Publicações, Datasets.
- Bilíngue: português e inglês.
- Padrão de indústria: React + TypeScript.
- Dados estruturados em SQLite.
- Hospedagem e deploy pelo GitHub (GitHub Pages + GitHub Actions).
- Atualização periódica (≈ semestral) feita pelo comitê, de forma revisável no git.

## 3. Não-objetivos

- Login, área administrativa ou edição pelo navegador.
- Backend/servidor em produção.
- Hospedar código, PDFs pesados ou arquivos de dataset (só links).
- Integração automática com Lattes/Scholar/ORCID (pode vir depois).

## 4. Anti-objetivos (seria um fracasso mesmo funcionando)

- Atualização semestral exigir conhecimento do código React — o comitê deve mexer só nos dados.
- Mudanças nos dados ilegíveis no git (ex.: arquivo `.db` binário versionado).
- Site que quebra ao recarregar uma rota interna no GitHub Pages (erro 404).
- Página em inglês com buracos sem tradução e sem fallback.

## 5. Restrições

- Sem servidor: GitHub Pages serve apenas arquivos estáticos.
- Apenas o comitê tem permissão de escrita no repositório.
- Ambiente disponível: Node 24 (com `node:sqlite` embutido), npm 11, git, gh. Não há `sqlite3` CLI nem Docker — o projeto não deve depender deles.

## 6. Abordagens consideradas

| | Abordagem | Trade-off |
|---|---|---|
| **A (escolhida)** | Dados em arquivos `.sql` de texto → build monta o `.db` com `node:sqlite` → exporta JSON → site React estático | Mantém SQLite relacional e diffs legíveis; exige SQL básico para editar e uma etapa extra de build |
| B | Arquivo `.db` carregado no navegador via sql.js | ~1 MB de WASM no cliente; `.db` binário no git, sem diff revisável |
| C | Abrir mão do SQLite e usar JSON/YAML | Mais simples, mas contraria a escolha do SQLite e deixa relações manuais |

**Escolha do usuário: A.**

## 7. Arquitetura

```
data/
  schema.sql            estrutura das tabelas
  seed/*.sql            um arquivo por tabela (INSERTs), editados pelo comitê
scripts/
  build-db.ts           cria build/site.db a partir de schema + seed (node:sqlite)
  export-json.ts        consulta o .db e gera src/generated/*.json tipados
public/img/...          fotos de pesquisadores, imagens de projetos
src/                    app React + TypeScript
.github/workflows/      CI: valida dados → build → deploy no Pages
```

Fluxo: `npm run build` = `build-db` → `export-json` → build do site estático. O `.db` gerado **não é versionado** (`.gitignore`); a fonte da verdade são os `.sql`.

**Validação no build** (o build falha se):
- chave estrangeira inválida (`PRAGMA foreign_keys = ON`);
- campo obrigatório em português vazio;
- slug duplicado;
- imagem referenciada que não existe em `public/`.

Campos em inglês vazios **não** quebram o build: caem no português (fallback) e geram aviso no log.

## 8. Modelo de dados

Campos de texto traduzíveis seguem o padrão `campo_pt` / `campo_en`.

- **grupo** (1 linha): nome_pt/en, sigla, descricao_pt/en, missao_pt/en, email, endereco, links institucionais (universidade, programa).
- **linhas_pesquisa**: id, slug, titulo_pt/en, descricao_pt/en, ordem.
- **pesquisadores**: id, slug, nome, nivel (`coordenador` | `pos_doc` | `doutorado` | `mestrado` | `pibic` | `colaborador`), foto, email, lattes, orcid, github, scholar, bio_pt/en, ano_entrada, ano_saida (nulo = ativo; preenchido = egresso).
- **projetos**: id, slug, titulo_pt/en, resumo_pt/en, descricao_pt/en (Markdown), imagem, status (`andamento` | `concluido`), linha_pesquisa_id, ano_inicio, destaque (0/1 — aparece na Home), ordem (posição entre os destaques). *Decisão minha: o comitê escolhe os destaques pelos dados, sem tocar no código.*
- **projeto_pesquisadores**: projeto_id, pesquisador_id, papel_pt/en.
- **repositorios**: id, projeto_id, pesquisador_id, titulo_pt/en, url, descricao_pt/en.
- **publicacoes**: id, titulo (original, não traduzido), autores (texto livre, como na citação), veiculo, ano, tipo (`periodico` | `conferencia` | `capitulo` | `tese` | `dissertacao` | `tcc` | `outro`), doi, url_pdf, url_git, projeto_id (opcional), bibtex (opcional).
- **publicacao_pesquisadores**: publicacao_id, pesquisador_id — liga autores internos ao perfil.
- **datasets**: id, slug, nome, descricao_pt/en, url, licenca, ano, projeto_id (opcional).
- **dataset_pesquisadores**: dataset_id, pesquisador_id.

## 9. Páginas e rotas

Prefixo de idioma em todas as rotas: `/pt/...` e `/en/...`; `/` redireciona para `/pt/`. Seletor de idioma no cabeçalho mantém a página atual.

| Rota | Conteúdo |
|---|---|
| `/:lang/` | Sobre o grupo, missão, linhas de pesquisa, projetos em destaque, contato |
| `/:lang/pesquisadores` | Agrupados por nível; seção "Egressos" separada |
| `/:lang/projetos` | Cards filtráveis por linha e status |
| `/:lang/projetos/:slug` | Descrição, equipe, repositórios git (por autor), publicações e datasets do projeto |
| `/:lang/publicacoes` | Lista por ano, filtro por tipo e busca por texto; links DOI/PDF/git; copiar BibTeX |
| `/:lang/datasets` | Lista de datasets (inicialmente 1: Edvaldo + Luiz) |

Os slugs de rota são os mesmos nos dois idiomas (só o prefixo muda). Textos fixos da interface (menus, rótulos) ficam num dicionário TypeScript `pt`/`en` com tipagem que impede chave faltando.

## 10. Stack (decisões tomadas por mim, ajustáveis)

- **Vite + React + TypeScript (strict)**.
- **React Router (framework mode) com `ssr: false` + `prerender`** de todas as rotas: gera um HTML por página → bom para SEO/Google Scholar e evita o 404 ao recarregar no GitHub Pages.
- **Tailwind CSS** para estilo.
- **ESLint + Prettier**; **Vitest** para os scripts de dados e componentes críticos.
- **GitHub Actions**: em PR → validar dados + lint + testes + build; em push na `main` → deploy no Pages.
- **Markdown** nas descrições longas de projeto (renderizado no build).

## 11. Fluxo de atualização semestral (comitê)

1. Criar branch, editar os arquivos em `data/seed/*.sql` e adicionar imagens em `public/img/`.
2. `npm run dev` para conferir localmente (ou só abrir PR).
3. Abrir PR → CI valida → revisão do comitê → merge → deploy automático.

Um `CONTRIBUTING.md` explica esse fluxo com exemplos de `INSERT` para cada tabela.

## 12. Deixado para o construtor

- Identidade visual detalhada (cores, tipografia, layout) — a definir com o comitê, ver pendências.
- Organização interna de componentes e pastas em `src/`.
- Ordenação padrão de listas (ex.: pesquisadores por nome dentro do nível).
- Dados de exemplo para desenvolvimento até chegarem os dados reais.

## 12.1 Decisões após revisão (2026-12-09)

- **Páginas próprias** para pesquisador (`/:lang/pesquisadores/:slug`), projeto e publicação (`/:lang/publicacoes/:slug`, com metatags `citation_*` para o Google Scholar). `publicacoes` ganha coluna `slug` e `resumo_pt/en`. Datasets ficam só em lista por enquanto.
- **Histórico de vínculos**: `pesquisadores` perde `nivel`, `ano_entrada` e `ano_saida`, ganha `destino_atual` (para egressos); nova tabela `vinculos` (pesquisador_id, nivel, ano_entrada, ano_saida). Registros nunca são apagados. Egresso = sem vínculo aberto.
- **Começar devagar, em fases** (o schema nasce completo):
  - Fase 1: Home, Pesquisadores + perfil com trajetória, Projetos + página, Publicações em lista por ano, PT/EN, deploy automático.
  - Fase 2: página de cada publicação + Scholar, busca/filtros/Citar, página de Datasets.
  - Fase 3 (a decidir): notícias, fotos do grupo, importação ORCID/Lattes.
- Documento de visão geral para o grupo: https://claude.ai/artifact/J5d89K9gcRaXCkAzeJPiBj

## 13. Pendências (dependem do grupo)

- Nome/sigla do grupo, logo e eventual identidade visual da universidade.
- Nome da organização/repositório no GitHub (define a URL base) e se haverá domínio próprio.
- Conteúdo real: textos, pesquisadores, projetos, publicações.
