/** Read-only access to the generated bundle, with relations resolved. */
import raw from "../generated/data.json";
import type {
  DataBundle, Dataset, Linha, Noticia, Parceiro, Pessoa, Projeto, Publicacao, Repo,
} from "./types";

const db = raw as unknown as DataBundle;

const byId = <T extends { id: number }>(rows: T[]) => new Map(rows.map((r) => [r.id, r]));
const people = byId(db.pesquisadores);
const projects = byId(db.projetos);
const lines = byId(db.linhas_pesquisa);

export const getGroup = () => db.grupo;
export const getLines = (): Linha[] => [...db.linhas_pesquisa].sort((a, b) => a.ordem - b.ordem);
export const getLine = (id: number | null) => (id == null ? undefined : lines.get(id));
export const getPeople = (): Pessoa[] => db.pesquisadores;
export const getPerson = (slug: string) => db.pesquisadores.find((p) => p.slug === slug);
export const getPersonById = (id: number) => people.get(id);
export const getVinculos = () => db.vinculos;
export const getProjects = (): Projeto[] => [...db.projetos].sort((a, b) => a.ordem - b.ordem);
export const getProject = (slug: string) => db.projetos.find((p) => p.slug === slug);
export const getProjectById = (id: number | null) => (id == null ? undefined : projects.get(id));
export const getPublications = (): Publicacao[] => [...db.publicacoes].sort((a, b) => b.ano - a.ano || a.id - b.id);
export const getPublication = (slug: string) => db.publicacoes.find((p) => p.slug === slug);
export const getDatasets = (): Dataset[] => [...db.datasets].sort((a, b) => a.exemplo - b.exemplo || a.id - b.id);
export const getRepos = (): Repo[] => db.repositorios;
export const getNews = (): Noticia[] => [...db.noticias].sort((a, b) => b.data.localeCompare(a.data));
export const getPartners = (): Parceiro[] => [...db.parceiros].sort((a, b) => a.ordem - b.ordem);
export const getFeaturedProjects = () => getProjects().filter((p) => p.destaque);

export function getStats() {
  const active = new Set(db.vinculos.filter((v) => v.ano_saida == null).map((v) => v.pesquisador_id));
  return {
    pessoas: active.size,
    projetos: db.projetos.length,
    publicacoes: db.publicacoes.length,
    ano: db.grupo.ano_fundacao,
  };
}

const defined = <T,>(x: T | undefined): x is T => x !== undefined;

export const projectTeam = (projectId: number) =>
  db.projeto_pesquisadores
    .filter((r) => r.projeto_id === projectId)
    .map((r) => ({ ...r, pessoa: people.get(r.pesquisador_id) }))
    .filter((r): r is typeof r & { pessoa: Pessoa } => !!r.pessoa);
export const projectRepos = (projectId: number) => db.repositorios.filter((r) => r.projeto_id === projectId);
export const projectPubs = (projectId: number) => getPublications().filter((p) => p.projeto_id === projectId);
export const projectDatasets = (projectId: number) => getDatasets().filter((d) => d.projeto_id === projectId);
export const projectAuthors = (projectId: number) =>
  projectTeam(projectId)
    .filter((r) => !db.vinculos.some((v) => v.pesquisador_id === r.pesquisador_id && v.nivel === "coordenacao"))
    .map((r) => r.pessoa);

export const personProjects = (personId: number) =>
  getProjects().filter((p) => db.projeto_pesquisadores.some((r) => r.projeto_id === p.id && r.pesquisador_id === personId));
export const personPubs = (personId: number) =>
  getPublications().filter((p) => db.publicacao_pesquisadores.some((r) => r.publicacao_id === p.id && r.pesquisador_id === personId));
export const pubMembers = (pubId: number): Pessoa[] =>
  db.publicacao_pesquisadores.filter((r) => r.publicacao_id === pubId).map((r) => people.get(r.pesquisador_id)).filter(defined);
export const datasetAuthors = (datasetId: number): Pessoa[] =>
  db.dataset_pesquisadores.filter((r) => r.dataset_id === datasetId).map((r) => people.get(r.pesquisador_id)).filter(defined);
