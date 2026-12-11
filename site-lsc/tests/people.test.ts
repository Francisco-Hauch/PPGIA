import { describe, expect, it } from "vitest";
import { getPerson } from "../src/lib/data";
import { currentLink, groupByLevel, isAlumni, trajectory } from "../src/lib/people";

const leo = getPerson("leo-exemplo")!;
const joana = getPerson("joana-exemplo")!;

describe("people", () => {
  it("orders a PIBIC → Mestrado trajectory by entry year", () => {
    expect(trajectory(leo.id).map((v) => [v.nivel, v.ano_entrada, v.ano_saida])).toEqual([
      ["pibic", 2022, 2023],
      ["mestrado", 2024, null],
    ]);
  });

  it("uses the open link as current level", () => {
    expect(currentLink(leo.id)?.nivel).toBe("mestrado");
  });

  it("treats someone with only closed links as alumni, outside the level groups", () => {
    expect(isAlumni(joana.id)).toBe(true);
    const all = Object.values(groupByLevel()).flat();
    expect(all.find((p) => p.id === joana.id)).toBeUndefined();
    expect(all.filter((p) => p.id === leo.id)).toHaveLength(1);
  });

  it("groups by level in fixed order, names A–Z", () => {
    const g = groupByLevel();
    expect(Object.keys(g)).toEqual(["coordenacao", "pos_doc", "doutorado", "mestrado", "pibic", "colaborador", "estudante"]);
    expect(g.mestrado.map((p) => p.nome)).toEqual(["Diego Exemplo", "Eduardo Exemplo", "Edvaldo Exemplo", "Leo Exemplo"]);
  });
});
