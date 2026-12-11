import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getStats, personPubs, getPerson } from "../src/lib/data";
import { renderAt } from "./render";

describe("Início", () => {
  it("shows the group, research lines, news, partners and stats", async () => {
    renderAt("/pt");
    expect(await screen.findByRole("heading", { level: 1, name: "[Nome do Grupo de Pesquisa]" })).toBeInTheDocument();
    for (const l of ["Robótica", "Visão computacional", "Navegação"]) expect(screen.getByText(l)).toBeInTheDocument();
    expect(screen.getByText("Robô Cata-Canecas encontra 47 canecas em um semestre")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /\[Empresa parceira \d\]/ })).toHaveLength(6);
    const stats = screen.getByTestId("stats");
    expect(within(stats).getByText(String(getStats().pessoas))).toBeInTheDocument();
  });

  it("speaks English under /en", async () => {
    renderAt("/en");
    expect(await screen.findByRole("link", { name: /Meet the group/ })).toBeInTheDocument();
    expect(screen.getByText("Mug-Finder Robot finds 47 mugs in one semester")).toBeInTheDocument();
  });
});

describe("Pesquisadores", () => {
  it("groups people by current level and lists alumni separately", async () => {
    renderAt("/pt/pesquisadores");
    const mestrado = await screen.findByRole("region", { name: "Mestrado" });
    expect(within(mestrado).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Diego Exemplo", "Eduardo Exemplo", "Edvaldo Exemplo", "Leo Exemplo",
    ]);
    const egressos = screen.getByRole("region", { name: "Egressos" });
    expect(within(egressos).getByText("Joana Exemplo")).toBeInTheDocument();
    expect(within(egressos).getByText("PIBIC 2020–2021 → Mestrado 2022–2023")).toBeInTheDocument();
    expect(within(egressos).getByText("Doutorado em [Universidade no exterior]")).toBeInTheDocument();
    expect(screen.getAllByText("Leo Exemplo")).toHaveLength(1);
  });
});

describe("Perfil", () => {
  it("shows the trajectory, projects and publications of a person", async () => {
    renderAt("/pt/pesquisadores/leo-exemplo");
    expect(await screen.findByRole("heading", { level: 1, name: "Leo Exemplo" })).toBeInTheDocument();
    const traj = screen.getByRole("region", { name: "Trajetória no grupo" });
    expect(within(traj).getAllByRole("listitem")).toHaveLength(2);
    expect(within(traj).getByText("2022 – 2023")).toBeInTheDocument();
    expect(within(traj).getByText("2024 – atual")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Teleoperação" })).toBeInTheDocument();
    const pubs = screen.getByRole("region", { name: /Publicações de Leo/ });
    expect(within(pubs).getAllByRole("article")).toHaveLength(personPubs(getPerson("leo-exemplo")!.id).length);
  });

  it("renders the 404 content for an unknown person", async () => {
    renderAt("/pt/pesquisadores/ninguem");
    expect(await screen.findByText("Esta página se perdeu no laboratório.")).toBeInTheDocument();
  });
});
