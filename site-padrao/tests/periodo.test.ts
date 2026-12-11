import { describe, expect, it } from "vitest";
import { translate } from "../src/i18n";
import { NIVEIS, periodo } from "../src/lib/people";
import type { Vinculo } from "../src/lib/types";

const v = (ano_entrada: number | null, ano_saida: number | null) =>
  ({ id: 1, pesquisador_id: 1, nivel: "mestrado", ano_entrada, ano_saida, descricao_pt: null, descricao_en: null }) as Vinculo;
const t = (k: string) => translate("pt", k as never);
const tEn = (k: string) => translate("en", k as never);

describe("periodo (entry year is optional: CNPq often has only the exit date)", () => {
  it("shows both years", () => expect(periodo(v(2019, 2021), t)).toBe("2019–2021"));
  it("shows an open link as current", () => expect(periodo(v(2024, null), t)).toBe("2024–atual"));
  it("shows only the exit year when the entry is unknown", () => {
    expect(periodo(v(null, 2016), t)).toBe("até 2016");
    expect(periodo(v(null, 2016), tEn)).toBe("until 2016");
  });
  it("shows only 'current' when an open link has no entry year", () => expect(periodo(v(null, null), t)).toBe("atual"));
});

describe("levels", () => {
  it("include 'estudante' for alumni whose level CNPq does not give, with labels in both languages", () => {
    expect(NIVEIS).toContain("estudante");
    for (const n of NIVEIS) {
      expect(translate("pt", `nivel.${n}` as never)).not.toMatch(/^nivel\./);
      expect(translate("en", `nivel.${n}` as never)).not.toMatch(/^nivel\./);
    }
  });
});
