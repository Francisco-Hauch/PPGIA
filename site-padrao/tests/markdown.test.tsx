import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getProject } from "../src/lib/data";
import { renderAt } from "./render";

const p = getProject("teleoperacao")!;
const original = p.descricao_pt;
afterEach(() => {
  p.descricao_pt = original;
});

describe("Project description (spec §10: Markdown)", () => {
  it("renders paragraphs, emphasis, lists and links", async () => {
    p.descricao_pt = "Primeiro parágrafo com **negrito**.\n\nSegundo parágrafo:\n\n- item um\n- item dois\n\nVeja o [repositório](https://github.com/exemplo).";
    renderAt("/pt/projetos/teleoperacao");
    expect(await screen.findByText("negrito", { selector: "strong" })).toBeInTheDocument();
    expect(screen.getByText("item dois", { selector: "li" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "repositório" })).toHaveAttribute("href", "https://github.com/exemplo");
    expect(screen.queryByText(/\*\*/)).toBeNull();
  });
});
