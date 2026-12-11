import type { Publicacao } from "./types";

const ENTRY: Record<Publicacao["tipo"], [string, string]> = {
  periodico: ["article", "journal"],
  conferencia: ["inproceedings", "booktitle"],
  capitulo: ["incollection", "booktitle"],
  tese: ["phdthesis", "school"],
  dissertacao: ["mastersthesis", "school"],
  tcc: ["misc", "howpublished"],
  outro: ["misc", "howpublished"],
};

/** Uses the curated BibTeX when present; otherwise builds one from the row. */
export function toBibtex(p: Publicacao): string {
  if (p.bibtex) return p.bibtex;
  const [type, venueKey] = ENTRY[p.tipo];
  const key = p.slug.replace(/-/g, "");
  const fields: [string, string | number | null][] = [
    ["title", p.titulo],
    ["author", p.autores.split(/,\s*/).join(" and ")],
    [venueKey, p.veiculo],
    ["year", p.ano],
    ["doi", p.doi],
  ];
  const width = Math.max(...fields.map(([k]) => k.length));
  const body = fields
    .filter(([, v]) => v != null && v !== "")
    .map(([k, v]) => `  ${k.padEnd(width)} = {${v}}`)
    .join(",\n");
  return `@${type}{${key},\n${body}\n}`;
}

export const bibFilename = (p: Publicacao) => `${p.slug}.bib`;

export function downloadBib(p: Publicacao) {
  const url = URL.createObjectURL(new Blob([toBibtex(p)], { type: "application/x-bibtex" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: bibFilename(p) });
  a.click();
  URL.revokeObjectURL(url);
}
