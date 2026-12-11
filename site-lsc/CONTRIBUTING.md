# Atualização semestral do site

Só o comitê edita o site. Cada aluno mantém o próprio repositório git, e o site guarda apenas o link para ele.

## Fluxo

1. Recolha o material do semestre: pessoas novas, mudanças de nível, egressos, projetos, publicações, datasets e repositórios.
2. Crie uma branch a partir da `main`, por exemplo `git switch -c atualizacao-2027-1`.
3. Edite os arquivos de `data/seed/`, um por tabela. Coloque as imagens em `public/img/...` e use o caminho relativo `img/...` no SQL.
4. Atualize `atualizado_pt` e `atualizado_en` em `01_grupo.sql`, por exemplo `'2027.1'`.
5. Rode `npm test`. O teste falha se houver id inexistente, imagem faltando ou campo obrigatório vazio, e lista os campos `_en` vazios.
6. Confira o resultado com `npm run dev`.
7. Abra um pull request. Quando o CI estiver verde, faça o merge: o push na `main` publica o site.

**Regras:**

- Nunca apague uma pessoa nem um vínculo. O histórico é o que monta a *Trajetória* e os *Egressos*.
- Use `slug` em minúsculas, sem acento, com hífens. O slug vira o endereço (`/pt/pesquisadores/leo-exemplo`), então não mude o de algo já publicado.
- Os textos `_en` são opcionais. Quando faltam, a página em inglês mostra o texto em português.
- Use `NULL` para os campos que não existem: a página omite o botão correspondente (DOI, PDF, Código…).
- Use ids novos (o próximo número livre de cada tabela). Os exemplos abaixo já seguem os dados atuais.
- Os testes rodam sobre um seed de exemplo (`tests/fixtures/site/`); não é preciso mexer nele. O `npm test` também confere que o seed real em `data/seed/` gera o site.

## Exemplos por tabela

### `pesquisadores` + `vinculos`: pessoa nova

```sql
-- 03_pesquisadores.sql
-- (id, slug, nome, foto, email, lattes, orcid, github, scholar, bio_pt, bio_en, linha_id, destino_pt, destino_en)
INSERT INTO pesquisadores VALUES
 (33, 'maria-silva', 'Maria Silva', 'img/pessoas/maria-silva.jpg', 'maria@univ.br',
  'http://lattes.cnpq.br/000', NULL, 'https://github.com/mariasilva', NULL,
  'Bio em português.', 'Bio in English.', 2, NULL, NULL);

-- 04_vinculos.sql — (id, pesquisador_id, nivel, ano_entrada, ano_saida, descricao_pt, descricao_en)
-- nivel: coordenacao | pos_doc | doutorado | mestrado | pibic | colaborador | estudante
-- ano_entrada pode ser NULL quando não se sabe (a página mostra "até <ano de saída>" ou só "atual")
-- estudante = egresso cujo nível (IC, mestrado, doutorado) não se sabe
INSERT INTO vinculos VALUES (33, 33, 'pibic', 2027, NULL, 'Iniciação científica em visão.', 'Undergraduate research in vision.');
```

### `vinculos`: encerrar um vínculo e abrir outro (PIBIC → Mestrado)

```sql
-- Não apague o vínculo antigo: preencha o ano de saída
UPDATE vinculos SET ano_saida = 2028 WHERE id = 33;
-- e crie o novo nível.
INSERT INTO vinculos VALUES (34, 33, 'mestrado', 2029, NULL, 'Mestrado em navegação.', 'Master''s in navigation.');
```

Prefira corrigir direto na linha do `INSERT` original: o seed é recriado do zero a cada build, e o `UPDATE` acima só mostra a ideia.

### Egresso: saiu do grupo

```sql
-- feche o último vínculo (ano_saida) e diga para onde foi:
-- (..., destino_pt, destino_en) na linha da pessoa em 03_pesquisadores.sql
 (7, 'joana-exemplo', 'Joana Exemplo', ..., 'Doutorado na USP', 'PhD at USP');
```

### `linhas_pesquisa`

```sql
-- (id, slug, titulo_pt, titulo_en, descricao_pt, descricao_en, ordem)
INSERT INTO linhas_pesquisa VALUES (5, 'manipulacao', 'Manipulação', 'Manipulation', 'Descrição curta.', 'Short description.', 5);
```

### `projetos` + `projeto_pesquisadores`

```sql
-- (id, slug, titulo_pt, titulo_en, resumo_pt, resumo_en, descricao_pt, descricao_en, imagem, status, linha_id, ano_inicio, destaque, ordem)
-- status: andamento | concluido
INSERT INTO projetos VALUES
 (3, 'garra-macia', 'Garra macia', 'Soft gripper', 'Resumo de uma frase.', 'One-line summary.',
  'Descrição longa.', 'Long description.', 'img/projetos/garra-macia.jpg', 'andamento', 5, 2027, 0, 3);

-- (projeto_id, pesquisador_id, papel_pt, papel_en) — o nível aparece sozinho, aqui vai só o papel
INSERT INTO projeto_pesquisadores VALUES (3, 2, 'Orientação', 'Advisor'), (3, 33, 'autora', 'author');
```

### `repositorios`: git de cada aluno (aparece no projeto e na página Software)

```sql
-- (id, slug, nome, titulo_pt, titulo_en, descricao_pt, descricao_en, url, docs_url, tipo, linguagem, licenca, projeto_id, pesquisador_id)
-- tipo: ferramenta | guia | codigo_artigo
INSERT INTO repositorios VALUES
 (8, 'garra-macia-ctrl', 'garra-macia-ctrl', 'Código da Maria', 'Maria''s code', 'Controle da garra.', 'Gripper control.',
  'https://github.com/mariasilva/garra-macia-ctrl', NULL, 'codigo_artigo', 'Python', 'MIT', 3, 33);
```

### `publicacoes` + `publicacao_pesquisadores`

```sql
-- (id, slug, titulo, autores, veiculo, ano, tipo, resumo_pt, resumo_en, doi, url_pdf, url_codigo, bibtex, projeto_id)
-- tipo: periodico | conferencia | capitulo | tese | dissertacao | tcc | outro
-- autores: na ordem do artigo, separados por vírgula; bibtex NULL = gerado automaticamente
INSERT INTO publicacoes VALUES
 (3, 'garra-macia-2027', 'Uma garra macia para objetos frágeis', 'Maria Silva, Marco Antonio Simões Teixeira, Coautor Externo',
  'Anais do Congresso X', 2027, 'conferencia', 'Resumo.', 'Abstract.', '10.1234/abc.2027', 'https://exemplo.org/garra-macia-2027.pdf', NULL, NULL, 3);

-- membros do grupo entre os autores (viram link para o perfil)
INSERT INTO publicacao_pesquisadores VALUES (3, 33), (3, 2);
```

### `datasets` + `dataset_pesquisadores`

```sql
-- (id, slug, nome, descricao_pt, descricao_en, url_download, url_repo, licenca, formato, tamanho, ano, projeto_id, exemplo)
INSERT INTO datasets VALUES
 (1, 'garras-2027', 'Preensões da garra macia', 'O que contém e como foi coletado.', 'What it contains.',
  'https://zenodo.org/records/0000000', 'https://github.com/mariasilva/garras-2027', 'CC BY 4.0', 'CSV', '1,2 GB', 2027, 3, 0);
INSERT INTO dataset_pesquisadores VALUES (1, 33);
```

Quando os dados reais chegarem, apague as linhas com `exemplo = 1`.

### `noticias`

```sql
-- (id, slug, data, tag_pt, tag_en, titulo_pt, titulo_en, resumo_pt, resumo_en, imagem, url)
INSERT INTO noticias VALUES
 (3, 'premio-2027', '2027-06-10', 'Prêmio', 'Award', 'Título', 'Title', 'Resumo curto.', 'Short summary.', NULL, NULL);
```

### `parceiros`

```sql
-- (id, nome, logo, url, ordem)
INSERT INTO parceiros VALUES (4, 'Empresa X', 'img/parceiros/empresa-x.svg', 'https://empresa-x.com', 4);
```

### `grupo`: uma linha só (id = 1)

Edite os textos em `01_grupo.sql`, por exemplo o nome, o "sobre", o e-mail, o GitHub e a data da atualização.
A última coluna, `logo`, é o caminho da logo em `public/` (`img/logo-lsc.png`): ela aparece no cabeçalho e como ícone da aba.
O "sobre" e as descrições de projeto aceitam parágrafos separados por linha em branco; as descrições de projeto são Markdown.
