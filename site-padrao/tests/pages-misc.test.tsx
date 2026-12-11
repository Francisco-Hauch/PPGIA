import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderAt } from "./render";

describe("Datasets", () => {
  it("features the first real dataset and marks examples", async () => {
    renderAt("/pt/datasets");
    const featured = await screen.findByRole("region", { name: "[Nome do dataset]" });
    expect(within(featured).getByText("primeiro dataset")).toBeInTheDocument();
    expect(within(featured).getByText("CC BY 4.0")).toBeInTheDocument();
    expect(screen.getAllByText("exemplo")).toHaveLength(2);
    expect(screen.getByText("Tem um dataset para publicar?")).toBeInTheDocument();
  });
});

describe("Software", () => {
  it("filters repositories by type", async () => {
    renderAt("/pt/software");
    expect(await screen.findAllByRole("heading", { level: 3 })).toHaveLength(6);
    fireEvent.click(screen.getByRole("button", { name: /Guia/ }));
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Uso do CIMO"]);
  });

  it("reads the type filter from the URL and links the GitHub organization", async () => {
    renderAt("/pt/software?tipo=guia");
    expect((await screen.findAllByRole("heading", { level: 3 })).map((h) => h.textContent)).toEqual(["Uso do CIMO"]);
    expect(screen.getByRole("link", { name: /Organização no GitHub/ })).toBeInTheDocument();
  });
});

describe("Busca", () => {
  it("finds projects and publications ignoring accents", async () => {
    renderAt("/pt/busca?q=teleoperacao");
    const projects = await screen.findByRole("region", { name: /Projetos/ });
    expect(within(projects).getAllByRole("heading", { level: 3 })).toHaveLength(1);
    const pubs = screen.getByRole("region", { name: /Publicações/ });
    expect(within(pubs).getAllByRole("article").length).toBeGreaterThanOrEqual(2);
  });

  it("narrows to one category with the pills", async () => {
    renderAt("/pt/busca?q=teleoperacao");
    fireEvent.click(await screen.findByRole("button", { name: /^Projetos/ }));
    expect(screen.queryByRole("region", { name: /Publicações/ })).toBeNull();
  });

  it("asks for a term when the query is empty and says when nothing matches", async () => {
    renderAt("/pt/busca");
    expect(await screen.findByText("Digite um termo para buscar.")).toBeInTheDocument();
  });

  it("reports no results", async () => {
    renderAt("/pt/busca?q=zzzzz");
    expect(await screen.findByText("Nada encontrado. Tente outro termo.")).toBeInTheDocument();
  });
});

describe("404", () => {
  it("offers search, home and publications", async () => {
    renderAt("/pt/qualquer/coisa/inexistente");
    expect(await screen.findByRole("link", { name: /Voltar ao início/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver publicações/ })).toBeInTheDocument();
    expect(screen.getByRole("search")).toBeInTheDocument();
  });
});
