import { describe, expect, it } from "vitest";
import { pick, localePath, swapLang } from "../src/i18n";
import { pt } from "../src/i18n/pt";
import { en } from "../src/i18n/en";

describe("i18n", () => {
  it("falls back to Portuguese when _en is empty", () => {
    expect(pick({ titulo_pt: "A", titulo_en: "" }, "titulo", "en")).toBe("A");
    expect(pick({ titulo_pt: "A", titulo_en: null }, "titulo", "en")).toBe("A");
    expect(pick({ titulo_pt: "A", titulo_en: "B" }, "titulo", "en")).toBe("B");
  });
  it("has the same keys in both dictionaries", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(pt).sort());
  });
  it("builds and swaps localized paths", () => {
    expect(localePath("en", "/projetos")).toBe("/en/projetos");
    expect(localePath("pt", "/")).toBe("/pt");
    expect(swapLang("/pt/projetos/teleoperacao", "en")).toBe("/en/projetos/teleoperacao");
    expect(swapLang("/pt", "en")).toBe("/en");
  });
});
