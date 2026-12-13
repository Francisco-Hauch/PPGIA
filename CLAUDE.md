# Instruções para o Claude neste repositório

## Commits: o autor é sempre o Francisco

- Todo commit sai com autor e committer **Francisco-Hauch** (o `user.name`/`user.email` configurados neste repositório). Nunca use o Claude como autor ou committer.
- **Não** adicione a linha `Co-Authored-By: Claude ...` (nem qualquer outra atribuição ao Claude) nas mensagens de commit ou nas descrições de PR.
- Antes de commitar, confira com `git config user.name` que o nome é `Francisco-Hauch`.

## Enviar toda alteração para o GitHub

- Depois de cada alteração concluída e verificada (lint, typecheck e testes passando), faça commit e **push para `origin main`** (https://github.com/Francisco-Hauch/PPGIA), para o Francisco acompanhar pelo GitHub.
- O push na `main` dispara o deploy do site no GitHub Pages (https://francisco-hauch.github.io/PPGIA/). Depois do push, acompanhe o workflow ("Deploy no GitHub Pages") e avise se falhar.
- Nunca use `push --force` sem pedir antes.
