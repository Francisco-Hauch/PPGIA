// @vitest-environment node
// The committee's real seed (data/seed) must always build: FKs, required fields and images.
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildData } from "../scripts/build-data";

const root = path.resolve(__dirname, "..");
const db = buildData({
  schema: path.join(root, "data/schema.sql"),
  seedDir: path.join(root, "data/seed"),
  publicDir: path.join(root, "public"),
});
const person = (slug: string) => db.pesquisadores.find((p) => p.slug === slug)!;
const open = (slug: string) => db.vinculos.filter((v) => v.pesquisador_id === person(slug).id && v.ano_saida == null);

describe("real seed (LSC)", () => {
  it("describes the laboratory, with its logo", () => {
    expect(db.grupo.sigla).toBe("LSC");
    expect(db.grupo.nome_pt).toBe("Laboratório de Sistemas Ciberfísicos");
    expect(db.grupo.logo).toBe("img/logo-lsc.png");
    expect(db.grupo.ano_fundacao).toBe(2005);
  });

  it("has the four research lines, four projects and two publications", () => {
    expect(db.linhas_pesquisa.map((l) => l.slug)).toEqual([
      "ia-robotica-visao", "iot", "comunicacoes-5g-6g", "software-embarcado-simulacao",
    ]);
    expect(db.projetos).toHaveLength(4);
    expect(db.publicacoes.map((p) => p.doi).sort()).toEqual(["10.1007/978-3-032-32023-0_50", "10.1109/ICIT63637.2025.10965297"]);
  });

  it("has 17 current members and 15 alumni", () => {
    const active = new Set(db.vinculos.filter((v) => v.ano_saida == null).map((v) => v.pesquisador_id));
    expect(active.size).toBe(17);
    expect(db.pesquisadores.length - active.size).toBe(15);
  });

  it("places people at the right level", () => {
    expect(open("marco-antonio-simoes-teixeira")[0]?.nivel).toBe("coordenacao");
    expect(open("gustavo-andreas-gunther")[0]?.nivel).toBe("doutorado");
    expect(open("eduardo-lamy-lopes")[0]?.nivel).toBe("mestrado");
    expect(open("hiudy-martinhago-carvalho")[0]?.nivel).toBe("pibic");
    expect(open("karine-midori-nacano")).toHaveLength(0);
  });

  it("links the mining chapter to its authors from Crossref", () => {
    const pub = db.publicacoes.find((p) => p.doi === "10.1007/978-3-032-32023-0_50")!;
    expect(pub.autores).toBe("Eduardo Lamy Lopes, Marcelo Eduardo Pellenz, Marco Antonio Simões Teixeira");
    const ids = db.publicacao_pesquisadores.filter((x) => x.publicacao_id === pub.id).map((x) => x.pesquisador_id);
    expect(ids).toEqual([person("eduardo-lamy-lopes").id, person("marcelo-eduardo-pellenz").id, person("marco-antonio-simoes-teixeira").id]);
  });
});
