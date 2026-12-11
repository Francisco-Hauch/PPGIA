import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { meta } from "../src/routes/publication";
import type { Route } from "../src/routes/+types/publication";
import { renderAt } from "./render";

const metaFor = (slug: string, lang = "pt") => meta({ params: { lang, slug } } as unknown as Route.MetaArgs) as Record<string, string>[];

describe("Publicações", () => {
  it("lists every publication grouped by year", async () => {
    renderAt("/pt/publicacoes");
    expect(await screen.findByText("07 resultado(s)")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "2026" })).toBeInTheDocument();
  });

  it("searches ignoring accents", async () => {
    renderAt("/pt/publicacoes?q=haptico");
    expect(await screen.findByText("01 resultado(s)")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Controle compartilhado para teleoperação com retorno háptico" })).toBeInTheDocument();
  });

  it("filters by type with a count on each pill", async () => {
    renderAt("/pt/publicacoes");
    const pill = await screen.findByRole("button", { name: /Conferência/ });
    expect(pill).toHaveTextContent("03");
    fireEvent.click(pill);
    expect(await screen.findByText("03 resultado(s)")).toBeInTheDocument();
  });

  it("shows DOI/PDF/Code only when the field exists", async () => {
    renderAt("/pt/publicacoes?q=lombadas");
    const row = (await screen.findAllByRole("article"))[0]!;
    expect(within(row).getByRole("link", { name: "DOI" })).toBeInTheDocument();
    expect(within(row).queryByRole("link", { name: "PDF" })).toBeNull();
    expect(within(row).queryByRole("link", { name: "Código" })).toBeNull();
  });

  it("expands the BibTeX of a row", async () => {
    renderAt("/pt/publicacoes?q=lombadas");
    fireEvent.click(await screen.findByRole("button", { name: "Citar · BibTeX" }));
    expect(screen.getByText(/@inproceedings\{/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copiar BibTeX" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Baixar .bib" })).toBeInTheDocument();
  });

  it("says so when nothing matches", async () => {
    renderAt("/pt/publicacoes?q=zzzz");
    expect(await screen.findByText("Nenhuma publicação encontrada. Tente outro termo ou tipo.")).toBeInTheDocument();
  });
});

describe("Publicação", () => {
  it("shows the publication with its BibTeX and related project", async () => {
    renderAt("/pt/publicacoes/teleoperacao-latencia-variavel-2026");
    expect(await screen.findByRole("heading", { level: 1, name: "Teleoperação de braços robóticos sob latência variável" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Leo Exemplo" })).toBeInTheDocument();
    expect(screen.getByText(/@article\{/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Teleoperação" })).toBeInTheDocument();
  });

  it("omits the Code button when there is no code", async () => {
    renderAt("/pt/publicacoes/drone-le-lombadas-2026");
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByRole("link", { name: /Código/ })).toBeNull();
  });

  it("exposes Google Scholar citation meta", () => {
    const m = metaFor("controle-compartilhado-haptico-2025");
    expect(m.find((x) => x.name === "citation_title")?.content).toBe("Controle compartilhado para teleoperação com retorno háptico");
    expect(m.filter((x) => x.name === "citation_author")).toHaveLength(3);
    expect(m.find((x) => x.name === "citation_publication_date")?.content).toBe("2025");
    expect(m.some((x) => x.name === "citation_conference_title")).toBe(true);
    expect(m.some((x) => x.name === "citation_doi")).toBe(true);
  });

  it("only includes citation_pdf_url when there is a PDF", () => {
    expect(metaFor("drone-le-lombadas-2026").some((x) => x.name === "citation_pdf_url")).toBe(false);
    expect(metaFor("teleoperacao-latencia-variavel-2026").some((x) => x.name === "citation_journal_title")).toBe(true);
  });
});
