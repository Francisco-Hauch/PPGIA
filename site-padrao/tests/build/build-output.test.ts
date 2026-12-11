// @vitest-environment node
// Builds the site once with a GitHub Pages base path and inspects the prerendered output.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "../..");
const client = path.join(root, "build/client");
const read = (p: string) => fs.readFileSync(path.join(client, p), "utf8");

beforeAll(() => {
  execSync("npm run build", { cwd: root, env: { ...process.env, BASE_PATH: "/site-padrao/", SITE_DATA: "fixtures" }, stdio: "pipe" });
}, 180_000);

describe("prerendered build", () => {
  it("writes one HTML file per localized route", () => {
    for (const p of [
      "pt/index.html",
      "en/index.html",
      "pt/pesquisadores/index.html",
      "pt/pesquisadores/leo-exemplo/index.html",
      "en/projetos/teleoperacao/index.html",
      "pt/publicacoes/teleoperacao-latencia-variavel-2026/index.html",
      "en/datasets/index.html",
      "pt/software/index.html",
      "pt/busca/index.html",
    ]) {
      expect(fs.existsSync(path.join(client, p)), p).toBe(true);
    }
  });

  it("writes a GitHub Pages 404.html", () => {
    expect(read("404.html")).toContain("Página não encontrada");
  });

  it("redirects / to the Portuguese home under the base path", () => {
    expect(read("index.html")).toContain("/site-padrao/pt");
  });

  it("sets the document language per locale", () => {
    expect(read("pt/index.html")).toContain('<html lang="pt-BR"');
    expect(read("en/index.html")).toContain('<html lang="en"');
  });

  it("prefixes internal links with the base path", () => {
    expect(read("en/index.html")).toContain('href="/site-padrao/en/projetos"');
  });
});
