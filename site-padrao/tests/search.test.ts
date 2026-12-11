import { describe, expect, it } from "vitest";
import { normalize, searchAll } from "../src/lib/search";

describe("search", () => {
  it("normalizes accents and case", () => {
    expect(normalize("Teleoperação")).toBe("teleoperacao");
  });
  it("finds a project without accents", () => {
    expect(searchAll("teleoperacao", "pt").projetos[0]?.slug).toBe("teleoperacao");
  });
  it("finds people case-insensitively", () => {
    expect(searchAll("EDUARDO", "pt").pessoas.map((p) => p.slug)).toEqual(["eduardo-exemplo"]);
  });
  it("returns nothing for an empty query", () => {
    const r = searchAll("  ", "pt");
    expect([r.pessoas, r.projetos, r.publicacoes, r.datasets].every((x) => x.length === 0)).toBe(true);
  });
  it("matches publications by author and venue", () => {
    expect(searchAll("workshop", "pt").publicacoes.map((p) => p.slug)).toEqual(["controle-compartilhado-haptico-2025"]);
  });
});
