import { fireEvent, screen, waitFor, within } from "@testing-library/react";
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

describe("Header (LSC): menu no celular", () => {
  const menuBtn = () => screen.findByRole("button", { name: "Menu" });

  it("tem um botão Menu, fechado, que controla a navegação principal", async () => {
    renderAt("/pt");
    const btn = await menuBtn();
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(btn).toHaveAttribute("aria-controls", nav.id);
    expect(nav).not.toHaveClass("open");
  });

  it("abre e fecha a navegação ao tocar no botão", async () => {
    renderAt("/pt");
    const btn = await menuBtn();
    const nav = screen.getByRole("navigation", { name: "Principal" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(nav).toHaveClass("open");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(nav).not.toHaveClass("open");
  });

  it("fecha com Esc", async () => {
    renderAt("/pt");
    const btn = await menuBtn();
    fireEvent.click(btn);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  it("fecha ao navegar para outra página", async () => {
    renderAt("/pt");
    const btn = await menuBtn();
    fireEvent.click(btn);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    fireEvent.click(within(nav).getByRole("link", { name: "Projetos" }));
    await waitFor(() => expect(within(nav).getByRole("link", { name: "Projetos" })).toHaveClass("on"));
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("fecha ao tocar no link da própria página", async () => {
    renderAt("/pt");
    const btn = await menuBtn();
    fireEvent.click(btn);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    fireEvent.click(within(nav).getByRole("link", { name: "Início" }));
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  it("usa o rótulo do idioma da página", async () => {
    renderAt("/en");
    expect(await screen.findByRole("button", { name: "Menu" })).toBeInTheDocument();
  });
});
