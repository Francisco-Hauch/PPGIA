import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getProject, projectPubs } from "../src/lib/data";
import { renderAt } from "./render";

describe("Projetos", () => {
  it("lists every project with a counter", async () => {
    renderAt("/pt/projetos");
    expect(await screen.findByText("06 projetos")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(6);
  });

  it("filters by status from the URL", async () => {
    renderAt("/pt/projetos?status=concluido&linha=navegacao");
    await screen.findByText("02 projetos");
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Robô Cata-Canecas", "[Projeto 6]"]);
  });

  it("shows a message when no project matches", async () => {
    renderAt("/pt/projetos?status=concluido&linha=robotica");
    expect(await screen.findByText("Nenhum projeto com esses filtros.")).toBeInTheDocument();
  });
});

describe("Projeto", () => {
  it("shows the students' repositories, publications and the fact sheet", async () => {
    renderAt("/pt/projetos/teleoperacao");
    expect(await screen.findByRole("heading", { level: 1, name: "Teleoperação" })).toBeInTheDocument();
    const repos = screen.getByRole("region", { name: "Repositórios" });
    expect(within(repos).getAllByRole("link", { name: /Abrir repositório/ })).toHaveLength(2);
    const pubs = screen.getByRole("region", { name: "Publicações do projeto" });
    expect(within(pubs).getAllByRole("article")).toHaveLength(projectPubs(getProject("teleoperacao")!.id).length);
    expect(within(pubs).getAllByRole("article").length).toBeGreaterThanOrEqual(2);
    const ficha = screen.getByRole("region", { name: "Ficha" });
    expect(within(ficha).getByText("Início").nextSibling).toHaveTextContent("2024");
  });

  it("renders 404 content for an unknown project", async () => {
    renderAt("/pt/projetos/nao-existe");
    expect(await screen.findByText("Esta página se perdeu no laboratório.")).toBeInTheDocument();
  });
});

describe("prerender/hydration", () => {
  it("server markup ignores the query string so hydration matches the static HTML", async () => {
    const { renderToString } = await import("react-dom/server");
    const { createRoutesStub } = await import("react-router");
    const Projects = (await import("../src/routes/projects")).default;
    const Stub = createRoutesStub([{ path: "/:lang/projetos", Component: Projects }]);
    const html = renderToString(<Stub initialEntries={["/pt/projetos?status=concluido"]} />);
    expect(html).toContain("06<!-- --> <!-- -->projetos");
  });
});
