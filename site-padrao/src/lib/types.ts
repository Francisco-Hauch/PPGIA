/** Mirrors data/schema.sql. Every table becomes one array (grupo is a single row). */
export type Lang = "pt" | "en";
export type Nivel = "coordenacao" | "pos_doc" | "doutorado" | "mestrado" | "pibic" | "colaborador" | "estudante";
export type Status = "andamento" | "concluido";
export type TipoRepo = "ferramenta" | "guia" | "codigo_artigo";
export type TipoPub = "periodico" | "conferencia" | "capitulo" | "tese" | "dissertacao" | "tcc" | "outro";
type T = string | null;

export interface Grupo {
  id: 1; sigla: string; nome_pt: string; nome_en: T;
  universidade: T; departamento: T; programa: T; email: T; sala: T;
  ano_fundacao: number | null; github_url: T;
  atualizado_pt: T; atualizado_en: T; tagline_pt: T; tagline_en: T;
  sobre_pt: T; sobre_en: T; missao_pt: T; missao_en: T;
  palavras_chave_pt: T; palavras_chave_en: T; foto_hero: T; foto_equipe: T; logo: T;
}
export interface Linha { id: number; slug: string; titulo_pt: string; titulo_en: T; descricao_pt: T; descricao_en: T; ordem: number }
export interface Pessoa {
  id: number; slug: string; nome: string; foto: T; email: T; lattes: T; orcid: T; github: T; scholar: T;
  bio_pt: T; bio_en: T; linha_id: number | null; destino_pt: T; destino_en: T;
}
export interface Vinculo {
  id: number; pesquisador_id: number; nivel: Nivel; ano_entrada: number | null; ano_saida: number | null;
  descricao_pt: T; descricao_en: T;
}
export interface Projeto {
  id: number; slug: string; titulo_pt: string; titulo_en: T; resumo_pt: string; resumo_en: T;
  descricao_pt: T; descricao_en: T; imagem: T; status: Status; linha_id: number | null;
  ano_inicio: number | null; destaque: number; ordem: number;
}
export interface ProjetoPessoa { projeto_id: number; pesquisador_id: number; papel_pt: T; papel_en: T }
export interface Repo {
  id: number; slug: string; nome: string; titulo_pt: T; titulo_en: T; descricao_pt: string; descricao_en: T;
  url: string; docs_url: T; tipo: TipoRepo; linguagem: T; licenca: T;
  projeto_id: number | null; pesquisador_id: number | null;
}
export interface Publicacao {
  id: number; slug: string; titulo: string; autores: string; veiculo: T; ano: number; tipo: TipoPub;
  resumo_pt: T; resumo_en: T; doi: T; url_pdf: T; url_codigo: T; bibtex: T; projeto_id: number | null;
}
export interface PubPessoa { publicacao_id: number; pesquisador_id: number }
export interface Dataset {
  id: number; slug: string; nome: string; descricao_pt: string; descricao_en: T;
  url_download: T; url_repo: T; licenca: T; formato: T; tamanho: T; ano: number | null;
  projeto_id: number | null; exemplo: number;
}
export interface DatasetPessoa { dataset_id: number; pesquisador_id: number }
export interface Noticia {
  id: number; slug: string; data: string; tag_pt: T; tag_en: T; titulo_pt: string; titulo_en: T;
  resumo_pt: T; resumo_en: T; imagem: T; url: T;
}
export interface Parceiro { id: number; nome: string; logo: T; url: T; ordem: number }

export interface DataBundle {
  grupo: Grupo;
  linhas_pesquisa: Linha[];
  pesquisadores: Pessoa[];
  vinculos: Vinculo[];
  projetos: Projeto[];
  projeto_pesquisadores: ProjetoPessoa[];
  repositorios: Repo[];
  publicacoes: Publicacao[];
  publicacao_pesquisadores: PubPessoa[];
  datasets: Dataset[];
  dataset_pesquisadores: DatasetPessoa[];
  noticias: Noticia[];
  parceiros: Parceiro[];
}
