# Site do grupo de pesquisa

Site estático e bilíngue (PT/EN) do grupo: pesquisadores, projetos, publicações, datasets e software.
Os dados ficam em arquivos SQL versionados neste repositório. O build transforma esses arquivos em JSON e gera um HTML por página,
e o resultado é publicado no GitHub Pages. O site não tem servidor, banco online nem login.

## Duas versões para o coordenador escolher

| Pasta | Visual | Home |
|---|---|---|
| [`site-padrao/`](site-padrao) | Claro, tipografia serifada, cartões arredondados, vinho como destaque | ![Home Padrão](docs/img/home-padrao.jpg) |
| [`site-lsc/`](site-lsc) | Fundo quadriculado, caixas com borda e barra escura, tipografia mono em caixa alta | ![Home LSC](docs/img/home-lsc.jpg) |

As duas versões têm as mesmas 11 páginas e o mesmo conteúdo, e compartilham dados, lógica e testes.
As pastas `data/`, `scripts/`, `src/lib/`, `src/i18n/` e `src/hooks/` são idênticas.
O que muda é a camada visual: `src/components/`, `src/routes/` (marcação) e `src/styles/`.

**Depois da escolha:**

1. Apague a pasta da versão que não foi escolhida.
2. Em `.github/workflows/deploy.yml`, deixe só a pasta escolhida em `options`, `default` e no fallback de `SITE`.
3. Em `.github/workflows/ci.yml`, deixe só ela na `matrix.site`.

## Rodar localmente

Requer Node 24 ou mais novo, que já traz o `node:sqlite`.

```bash
cd site-padrao        # ou site-lsc
npm ci
npm run dev           # http://localhost:5173/pt
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Gera os dados e sobe o servidor de desenvolvimento |
| `npm test` | Roda os testes, incluindo um build completo com o base path do GitHub Pages |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run build` | Gera `build/client/`, o site estático pronto para publicar |
| `npm run preview` | Serve o `build/client/` localmente |

## Como funciona

```
data/schema.sql + data/seed/*.sql  →  scripts/build-data.ts  →  src/generated/data.json  →  React Router (prerender)  →  build/client/*.html
```

- **Dados:** `data/seed/*.sql` são executados em ordem num SQLite em memória. O build falha nestes casos:
  - chave estrangeira inválida;
  - imagem referenciada que não existe em `public/`;
  - campo obrigatório vazio.

  Ele também avisa quando um campo `_en` está vazio. Nesse caso, a página em inglês mostra o texto em português.
- **Histórico:** ninguém é apagado. Cada mudança de nível (PIBIC → Mestrado → …) é um novo registro em `vinculos`. Quem não tem vínculo aberto aparece em *Egressos*.
- **Rotas:** `/pt/...` e `/en/...`. A raiz redireciona para `/pt`, e endereços desconhecidos mostram a página 404.
- **Busca e filtros:** acontecem no navegador e ignoram acentos. O estado fica na URL (`?q=`, `?tipo=`, `?linha=`, `?status=`), então um link filtrado pode ser compartilhado.
- **Publicações:** cada uma tem página própria com BibTeX (copiar ou baixar) e as meta tags `citation_*` lidas pelo Google Scholar.

## Deploy

- **Automático:** todo push na `main` publica a versão padrão (`site-padrao`).
- **Manual:** em *Actions → Deploy no GitHub Pages → Run workflow*, escolha a pasta.
- **Base path:** é o nome do repositório (`/<repo>/`) e é definido no workflow.
- **Primeira vez:** em *Settings → Pages*, selecione **GitHub Actions** como fonte.

O CI roda `npm ci`, lint, typecheck, testes e build nas duas pastas a cada pull request.

## Atualização semestral

Veja o `CONTRIBUTING.md` da pasta escolhida.
