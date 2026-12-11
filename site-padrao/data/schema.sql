-- Schema do site do grupo. Textos traduzíveis têm _pt (obrigatório quando indicado) e _en.
-- Regra de ouro: nunca apague um pesquisador; encerre o vínculo (ano_saida) e abra outro.

CREATE TABLE grupo (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  sigla TEXT NOT NULL CHECK (length(sigla) > 0),
  nome_pt TEXT NOT NULL CHECK (length(nome_pt) > 0), nome_en TEXT,
  universidade TEXT, departamento TEXT, programa TEXT, email TEXT, sala TEXT,
  ano_fundacao INTEGER, github_url TEXT,
  atualizado_pt TEXT, atualizado_en TEXT,
  tagline_pt TEXT, tagline_en TEXT,
  sobre_pt TEXT, sobre_en TEXT,
  missao_pt TEXT, missao_en TEXT,
  palavras_chave_pt TEXT, palavras_chave_en TEXT,
  foto_hero TEXT, foto_equipe TEXT,
  logo TEXT
);

CREATE TABLE linhas_pesquisa (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  titulo_pt TEXT NOT NULL CHECK (length(titulo_pt) > 0), titulo_en TEXT,
  descricao_pt TEXT, descricao_en TEXT,
  ordem INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE pesquisadores (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  nome TEXT NOT NULL CHECK (length(nome) > 0),
  foto TEXT, email TEXT, lattes TEXT, orcid TEXT, github TEXT, scholar TEXT,
  bio_pt TEXT, bio_en TEXT,
  linha_id INTEGER REFERENCES linhas_pesquisa(id),
  destino_pt TEXT, destino_en TEXT
);

CREATE TABLE vinculos (
  id INTEGER PRIMARY KEY,
  pesquisador_id INTEGER NOT NULL REFERENCES pesquisadores(id),
  nivel TEXT NOT NULL CHECK (nivel IN ('coordenacao','pos_doc','doutorado','mestrado','pibic','colaborador','estudante')),
  ano_entrada INTEGER, -- opcional: o CNPq muitas vezes só informa a saída
  ano_saida INTEGER,
  descricao_pt TEXT, descricao_en TEXT
);

CREATE TABLE projetos (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  titulo_pt TEXT NOT NULL CHECK (length(titulo_pt) > 0), titulo_en TEXT,
  resumo_pt TEXT NOT NULL CHECK (length(resumo_pt) > 0), resumo_en TEXT,
  descricao_pt TEXT, descricao_en TEXT,
  imagem TEXT,
  status TEXT NOT NULL CHECK (status IN ('andamento','concluido')),
  linha_id INTEGER REFERENCES linhas_pesquisa(id),
  ano_inicio INTEGER,
  destaque INTEGER NOT NULL DEFAULT 0,
  ordem INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE projeto_pesquisadores (
  projeto_id INTEGER NOT NULL REFERENCES projetos(id),
  pesquisador_id INTEGER NOT NULL REFERENCES pesquisadores(id),
  papel_pt TEXT, papel_en TEXT,
  PRIMARY KEY (projeto_id, pesquisador_id)
);

CREATE TABLE repositorios (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  nome TEXT NOT NULL CHECK (length(nome) > 0),
  titulo_pt TEXT, titulo_en TEXT,
  descricao_pt TEXT NOT NULL CHECK (length(descricao_pt) > 0), descricao_en TEXT,
  url TEXT NOT NULL,
  docs_url TEXT,
  tipo TEXT NOT NULL CHECK (tipo IN ('ferramenta','guia','codigo_artigo')),
  linguagem TEXT, licenca TEXT,
  projeto_id INTEGER REFERENCES projetos(id),
  pesquisador_id INTEGER REFERENCES pesquisadores(id)
);

CREATE TABLE publicacoes (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  titulo TEXT NOT NULL CHECK (length(titulo) > 0),
  autores TEXT NOT NULL CHECK (length(autores) > 0),
  veiculo TEXT,
  ano INTEGER NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('periodico','conferencia','capitulo','tese','dissertacao','tcc','outro')),
  resumo_pt TEXT, resumo_en TEXT,
  doi TEXT, url_pdf TEXT, url_codigo TEXT, bibtex TEXT,
  projeto_id INTEGER REFERENCES projetos(id)
);

CREATE TABLE publicacao_pesquisadores (
  publicacao_id INTEGER NOT NULL REFERENCES publicacoes(id),
  pesquisador_id INTEGER NOT NULL REFERENCES pesquisadores(id),
  PRIMARY KEY (publicacao_id, pesquisador_id)
);

CREATE TABLE datasets (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  nome TEXT NOT NULL CHECK (length(nome) > 0),
  descricao_pt TEXT NOT NULL CHECK (length(descricao_pt) > 0), descricao_en TEXT,
  url_download TEXT, url_repo TEXT, licenca TEXT, formato TEXT, tamanho TEXT,
  ano INTEGER,
  projeto_id INTEGER REFERENCES projetos(id),
  exemplo INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE dataset_pesquisadores (
  dataset_id INTEGER NOT NULL REFERENCES datasets(id),
  pesquisador_id INTEGER NOT NULL REFERENCES pesquisadores(id),
  PRIMARY KEY (dataset_id, pesquisador_id)
);

CREATE TABLE noticias (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  data TEXT NOT NULL,
  tag_pt TEXT, tag_en TEXT,
  titulo_pt TEXT NOT NULL CHECK (length(titulo_pt) > 0), titulo_en TEXT,
  resumo_pt TEXT, resumo_en TEXT,
  imagem TEXT, url TEXT
);

CREATE TABLE parceiros (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL CHECK (length(nome) > 0),
  logo TEXT, url TEXT,
  ordem INTEGER NOT NULL DEFAULT 0
);
