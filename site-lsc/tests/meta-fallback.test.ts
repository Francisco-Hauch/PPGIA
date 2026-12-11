import { afterEach, describe, expect, it } from "vitest";
import { getGroup, getProject, getPublication } from "../src/lib/data";
import { meta as homeMeta } from "../src/routes/home";
import { meta as projectMeta } from "../src/routes/project";
import { meta as pubMeta } from "../src/routes/publication";

type M = { title?: string; name?: string; content?: string }[];
const restore: (() => void)[] = [];
/** Temporarily blank a field the way a committee member might ('' instead of NULL). */
function blank<T extends object>(row: T, key: keyof T, value: unknown = "") {
  const old = row[key];
  (row as Record<keyof T, unknown>)[key] = value;
  restore.push(() => ((row as Record<keyof T, unknown>)[key] = old));
}
afterEach(() => restore.splice(0).reverse().forEach((f) => f()));
const call = (fn: (a: never) => unknown, params: Record<string, string>) => fn({ params } as never) as M;
const desc = (m: M) => m.find((x) => x.name === "description")?.content;

describe("English meta falls back to Portuguese", () => {
  it("project title and description when the _en fields are ''", () => {
    const p = getProject("teleoperacao")!;
    blank(p, "titulo_en");
    blank(p, "resumo_en");
    const m = call(projectMeta, { lang: "en", slug: "teleoperacao" });
    expect(m[0]?.title).toBe(p.titulo_pt);
    expect(desc(m)).toBe(p.resumo_pt);
  });

  it("publication description when resumo_en is ''", () => {
    const p = getPublication("teleoperacao-latencia-variavel-2026")!;
    blank(p, "resumo_en");
    expect(desc(call(pubMeta, { lang: "en", slug: p.slug }))).toBe(p.resumo_pt);
  });

  it("home title and description when nome_en/tagline_en are missing", () => {
    const g = getGroup();
    blank(g, "nome_en");
    blank(g, "tagline_en", null);
    const m = call(homeMeta, { lang: "en" });
    expect(m[0]?.title).toContain(g.nome_pt);
    expect(desc(m)).toBe(g.tagline_pt);
  });
});
