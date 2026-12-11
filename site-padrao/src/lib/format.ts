import { pubMembers } from "./data";
import type { Lang, Pessoa, Publicacao } from "./types";

const MESES_PT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split("-").map(Number);
  const i = (m ?? 1) - 1;
  return lang === "pt" ? `${d} ${MESES_PT[i]} ${y}` : `${MONTHS_EN[i]} ${d}, ${y}`;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Splits the author line into the lead author (linked when a member) and the rest. */
export function authorsParts(p: Publicacao): { lead: string; member?: Pessoa; rest: string } {
  const [lead = "", ...rest] = p.autores.split(/,\s*/);
  const member = pubMembers(p.id).find((m) => m.nome === lead);
  return { lead, member, rest: rest.join(", ") };
}

export const domainPath = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
