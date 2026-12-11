import { describe, expect, it } from "vitest";
import { authorsParts, formatDate, pad2 } from "../src/lib/format";
import { getPublication } from "../src/lib/data";

describe("format", () => {
  it("formats dates per language", () => {
    expect(formatDate("2026-12-12", "pt")).toBe("12 dez 2026");
    expect(formatDate("2026-12-12", "en")).toBe("Dec 12, 2026");
  });
  it("pads counters", () => {
    expect(pad2(6)).toBe("06");
    expect(pad2(12)).toBe("12");
  });
  it("highlights the first author when they are a member", () => {
    const p = authorsParts(getPublication("controle-compartilhado-haptico-2025")!);
    expect(p.member?.slug).toBe("eduardo-exemplo");
    expect(p.lead).toBe("Eduardo Exemplo");
    expect(p.rest).toBe("Leo Exemplo, [Coordenação]");
  });
});
