# Laboratório de Sistemas Ciberfísicos (LSC) · PPGIa / PUCPR

Site estático e bilíngue (PT/EN) do laboratório: pesquisadores, projetos, publicações, datasets e software.
Os dados ficam em arquivos SQL versionados neste repositório. O build transforma esses arquivos em JSON e gera um HTML por página,
e o resultado é publicado no GitHub Pages. O site não tem servidor, banco online nem login.

![Home do site](docs/img/home-lsc.jpg)

O código está em [`site-lsc/`](site-lsc). A pasta `design/` guarda os modelos do Claude Design que serviram de referência.

## Rodar localmente

Requer Node 24 ou mais novo, que já traz o `node:sqlite`.

```bash
cd site-lsc
npm ci
npm run dev           # http://localhost:5173/pt
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Gera os dados e sobe o servidor de desenvolvimento |
| `npm test` | Roda os testes, incluindo um build completo com base path |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run build` | Gera `build/client/`, o site estático pronto para publicar |
| `npm run preview` | Serve o `build/client/` localmente |

Depois de editar um arquivo em `data/seed/`, reinicie o `npm run dev`: os dados são gerados quando o servidor sobe.

## Como funciona

```
data/schema.sql + data/seed/*.sql  →  scripts/build-data.ts  →  src/generated/data.json  →  React Router (prerender)  →  build/client/*.html
```

- **Dados:** `data/seed/*.sql` são executados em ordem num SQLite em memória. O build falha com chave estrangeira inválida,
  imagem referenciada que não existe em `public/` ou campo obrigatório vazio. Campo `_en` vazio só gera aviso:
  a página em inglês mostra o texto em português.
- **Testes:** usam um seed de exemplo fixo (`tests/fixtures/site/`), para que os dados reais possam mudar à vontade.
  O teste `tests/real-data.test.ts` garante que o seed real sempre gera o site.
- **Histórico:** ninguém é apagado. Cada mudança de nível (PIBIC → Mestrado → …) é um novo registro em `vinculos`.
  Quem não tem vínculo aberto aparece em *Egressos*.
- **Rotas:** `/pt/...` e `/en/...`. A raiz redireciona para `/pt`, e endereços desconhecidos mostram a página 404.
- **Busca e filtros:** acontecem no navegador e ignoram acentos. O estado fica na URL (`?q=`, `?tipo=`, `?linha=`, `?status=`).
- **Publicações:** cada uma tem página própria com BibTeX (copiar ou baixar) e as meta tags `citation_*` do Google Scholar.

## Deploy no GitHub Pages

1. Crie um repositório no GitHub e envie este projeto para a branch `main`:
   ```bash
   git remote add origin https://github.com/<usuario-ou-organizacao>/<repositorio>.git
   git push -u origin main
   ```
2. No repositório, vá em **Settings → Pages** e, em *Build and deployment → Source*, escolha **GitHub Actions**.
3. Em **Actions → Deploy no GitHub Pages → Run workflow** (ou com um novo push na `main`), o site é testado, gerado e publicado.
   O endereço aparece no resumo do job `deploy`: `https://<usuario>.github.io/<repositorio>/`.

O endereço base vem do nome do repositório, então nada precisa ser configurado à mão.
Num repositório chamado `<usuario>.github.io`, o site é servido na raiz. Para um domínio próprio, configure-o em *Settings → Pages*
e troque o `BASE_PATH` dos workflows por `/`.

O workflow `CI` roda lint, typecheck, testes e build em todo pull request.

## Atualização semestral

Veja [`site-lsc/CONTRIBUTING.md`](site-lsc/CONTRIBUTING.md).
