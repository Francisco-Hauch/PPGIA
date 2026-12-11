import { afterEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { buildData } from "../scripts/build-data";

const root = path.resolve(__dirname, "..");
const schema = path.join(root, "data/schema.sql");
const fixtureSeed = path.join(__dirname, "fixtures/seed");
const publicDir = path.join(__dirname, "fixtures/public");

/** Copies the base fixture seed into a temp dir and appends extra SQL as a later file. */
function seedWith(extra: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "seed-"));
  for (const f of fs.readdirSync(fixtureSeed)) fs.copyFileSync(path.join(fixtureSeed, f), path.join(dir, f));
  fs.writeFileSync(path.join(dir, "99_extra.sql"), extra);
  return dir;
}

afterEach(() => vi.restoreAllMocks());

describe("buildData", () => {
  it("exports all tables", () => {
    const b = buildData({ schema, seedDir: fixtureSeed, publicDir });
    expect(b.grupo.sigla).toBe("GP");
    expect(b.projetos).toHaveLength(1);
    expect(b.projeto_pesquisadores).toHaveLength(1);
    expect(b.vinculos).toEqual([]);
  });

  it("fails on bad foreign key", () => {
    const dir = seedWith("INSERT INTO projeto_pesquisadores (projeto_id, pesquisador_id) VALUES (1, 99);");
    expect(() => buildData({ schema, seedDir: dir, publicDir })).toThrow(/FOREIGN KEY/);
  });

  it("fails on duplicate slug", () => {
    const dir = seedWith(
      "INSERT INTO pesquisadores (id, slug, nome, bio_pt) VALUES (2, 'leo', 'Outro Leo', 'b');",
    );
    expect(() => buildData({ schema, seedDir: dir, publicDir })).toThrow(/UNIQUE/);
  });

  it("fails on empty required _pt field", () => {
    const dir = seedWith(
      "INSERT INTO linhas_pesquisa (id, slug, titulo_pt, ordem) VALUES (2, 'x', '', 2);",
    );
    expect(() => buildData({ schema, seedDir: dir, publicDir })).toThrow(/titulo_pt/);
  });

  it("fails on missing image", () => {
    const dir = seedWith("UPDATE pesquisadores SET foto = 'img/nao-existe.jpg' WHERE id = 1;");
    expect(() => buildData({ schema, seedDir: dir, publicDir })).toThrow(/img\/nao-existe\.jpg/);
  });

  it("warns on empty _en when _pt is filled", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const dir = seedWith("UPDATE projetos SET resumo_en = NULL WHERE id = 1;");
    buildData({ schema, seedDir: dir, publicDir });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("projetos.resumo_en"));
  });
});
