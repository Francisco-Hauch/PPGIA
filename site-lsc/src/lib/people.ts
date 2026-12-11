import { getPeople, getVinculos } from "./data";
import type { Nivel, Pessoa, Vinculo } from "./types";

export const NIVEIS: Nivel[] = ["coordenacao", "pos_doc", "doutorado", "mestrado", "pibic", "colaborador"];

export const trajectory = (personId: number): Vinculo[] =>
  getVinculos().filter((v) => v.pesquisador_id === personId).sort((a, b) => a.ano_entrada - b.ano_entrada);

/** The open link (no exit year). If several are open, the most recent wins. */
export const currentLink = (personId: number): Vinculo | undefined =>
  trajectory(personId).filter((v) => v.ano_saida == null).at(-1);

export const isAlumni = (personId: number) => trajectory(personId).length > 0 && !currentLink(personId);

/** Last link for alumni, current link otherwise. */
export const lastLink = (personId: number) => currentLink(personId) ?? trajectory(personId).at(-1);

const byName = (a: Pessoa, b: Pessoa) => a.nome.localeCompare(b.nome, "pt");

export function groupByLevel(): Record<Nivel, Pessoa[]> {
  const out = Object.fromEntries(NIVEIS.map((n) => [n, [] as Pessoa[]])) as Record<Nivel, Pessoa[]>;
  for (const p of getPeople()) {
    const link = currentLink(p.id);
    if (link) out[link.nivel].push(p);
  }
  for (const n of NIVEIS) out[n].sort(byName);
  return out;
}

export const getAlumni = (): Pessoa[] =>
  getPeople()
    .filter((p) => isAlumni(p.id))
    .sort((a, b) => (lastLink(b.id)?.ano_saida ?? 0) - (lastLink(a.id)?.ano_saida ?? 0) || byName(a, b));
