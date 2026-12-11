import { describe, expect, it } from "vitest";
import { getPublication } from "../src/lib/data";
import { bibFilename, toBibtex } from "../src/lib/bibtex";

describe("bibtex", () => {
  it("generates @article with doi for a journal paper", () => {
    const b = toBibtex(getPublication("teleoperacao-latencia-variavel-2026")!);
    expect(b.startsWith("@article{")).toBe(true);
    expect(b).toContain("doi     = {10.0000/exemplo.2026}");
    expect(b).toContain("author  = {Leo Exemplo and Eduardo Exemplo and [Coordenação] and Coautor Externo}");
    expect(b).toContain("journal = {Revista Brasileira de Robótica}");
  });
  it("uses booktitle for conferences and omits missing doi", () => {
    const b = toBibtex(getPublication("quanto-cafe-robo-2024")!);
    expect(b.startsWith("@inproceedings{")).toBe(true);
    expect(b).toContain("booktitle = {Simpósio de Robótica Doméstica}");
    expect(b).not.toContain("doi");
  });
  it("names the file after the slug", () => {
    expect(bibFilename(getPublication("quanto-cafe-robo-2024")!)).toBe("quanto-cafe-robo-2024.bib");
  });
});
