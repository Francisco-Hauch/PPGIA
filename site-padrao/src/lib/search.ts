import { getDatasets, getPeople, getProjects, getPublications } from "./data";
import { currentLink } from "./people";
import type { Lang } from "./types";

export const normalize = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

const hit = (q: string, ...fields: (string | null | undefined)[]) =>
  normalize(fields.filter(Boolean).join(" ")).includes(q);

export function searchAll(query: string, _lang: Lang) {
  const q = normalize(query);
  if (!q) return { pessoas: [], projetos: [], publicacoes: [], datasets: [] };
  return {
    pessoas: getPeople().filter((p) => currentLink(p.id) && hit(q, p.nome, p.bio_pt, p.bio_en)),
    projetos: getProjects().filter((p) => hit(q, p.titulo_pt, p.titulo_en, p.resumo_pt, p.resumo_en, p.descricao_pt)),
    publicacoes: getPublications().filter((p) => hit(q, p.titulo, p.autores, p.veiculo, p.resumo_pt)),
    datasets: getDatasets().filter((d) => hit(q, d.nome, d.descricao_pt, d.descricao_en)),
  };
}
