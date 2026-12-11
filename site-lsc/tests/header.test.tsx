import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderAt } from "./render";

describe("Header (LSC)", () => {
  it("marks Início as current on the home page", async () => {
    renderAt("/pt");
    const nav = await screen.findByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Início" })).toHaveClass("on");
    expect(within(nav).getByRole("link", { name: "Projetos" })).not.toHaveClass("on");
  });

  it("still marks Início when the static host adds a trailing slash", async () => {
    renderAt("/pt/");
    const nav = await screen.findByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Início" })).toHaveClass("on");
  });

  it("marks the section on nested pages", async () => {
    renderAt("/pt/projetos/teleoperacao");
    const nav = await screen.findByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Projetos" })).toHaveClass("on");
    expect(within(nav).getByRole("link", { name: "Início" })).not.toHaveClass("on");
  });
});
