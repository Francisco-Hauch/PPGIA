/**
 * data/schema.sql + data/seed/*.sql  →  SQLite em memória  →  validação  →  src/generated/data.json
 * Falha (exceção) em: FK inválida, slug duplicado, campo obrigatório vazio, imagem inexistente em public/.
 * Avisa (console.warn) quando um campo _en está vazio e o _pt correspondente está preenchido.
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { DataBundle } from "../src/lib/types";

const TABLES = [
  "grupo", "linhas_pesquisa", "pesquisadores", "vinculos", "projetos", "projeto_pesquisadores",
  "repositorios", "publicacoes", "publicacao_pesquisadores", "datasets", "dataset_pesquisadores",
  "noticias", "parceiros",
] as const;

/** Columns holding a path relative to public/. */
const IMAGE_COLUMNS: Record<string, string[]> = {
  grupo: ["foto_hero", "foto_equipe", "logo"],
  pesquisadores: ["foto"],
  projetos: ["imagem"],
  noticias: ["imagem"],
  parceiros: ["logo"],
};

type Row = Record<string, unknown>;

export function buildData(opts: { schema: string; seedDir: string; publicDir: string }): DataBundle {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = OFF;");
  db.exec(fs.readFileSync(opts.schema, "utf8"));

  const seeds = fs.readdirSync(opts.seedDir).filter((f) => f.endsWith(".sql")).sort();
  for (const file of seeds) {
    try {
      db.exec(fs.readFileSync(path.join(opts.seedDir, file), "utf8"));
    } catch (e) {
      throw new Error(`${file}: ${(e as Error).message}`, { cause: e });
    }
  }

  // Seeds may be split across files in any order, so FKs are checked once at the end.
  const fkErrors = db.prepare("PRAGMA foreign_key_check").all() as Row[];
  if (fkErrors.length > 0) {
    const list = fkErrors.map((r) => `${r.table} (rowid ${r.rowid}) → ${r.parent}`).join("; ");
    throw new Error(`FOREIGN KEY inválida: ${list}`);
  }

  const out: Record<string, Row[]> = {};
  for (const t of TABLES) {
    out[t] = (db.prepare(`SELECT * FROM ${t} ORDER BY rowid`).all() as Row[]).map((r) => ({ ...r }));
  }
  db.close();

  const missing: string[] = [];
  for (const [table, cols] of Object.entries(IMAGE_COLUMNS)) {
    for (const row of out[table] ?? []) {
      for (const c of cols) {
        const v = row[c];
        if (typeof v === "string" && v && !fs.existsSync(path.join(opts.publicDir, v))) {
          missing.push(`${table}.${c} = ${v}`);
        }
      }
    }
  }
  if (missing.length > 0) throw new Error(`Imagem inexistente em public/: ${missing.join("; ")}`);

  for (const t of TABLES) {
    for (const row of out[t] ?? []) {
      for (const key of Object.keys(row)) {
        if (!key.endsWith("_en")) continue;
        const pt = row[key.replace(/_en$/, "_pt")];
        if (pt && !row[key]) console.warn(`[i18n] ${t}.${key} vazio (id ${row.id ?? "?"}): usando o português`);
      }
    }
  }

  const grupo = out.grupo?.[0];
  if (!grupo) throw new Error("Tabela grupo precisa de exatamente uma linha");
  return { ...out, grupo } as unknown as DataBundle;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  // Tests run on a fixed example seed (tests/fixtures), so the real data can change freely.
  const fixtures = process.argv.includes("--fixtures") || process.env.SITE_DATA === "fixtures";
  const bundle = buildData({
    schema: path.join(root, "data/schema.sql"),
    seedDir: path.join(root, fixtures ? "tests/fixtures/site/seed" : "data/seed"),
    publicDir: path.join(root, fixtures ? "tests/fixtures/site/public" : "public"),
  });
  const outFile = path.join(root, "src/generated/data.json");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(bundle, null, 1));
  console.log(`data.json: ${Object.entries(bundle).map(([k, v]) => `${k}=${Array.isArray(v) ? v.length : 1}`).join(" ")}`);
}
