import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { LangSwitch } from "../src/components/LangSwitch";

const Stub = createRoutesStub([{ path: "/:lang/projetos", Component: LangSwitch }]);
const url = "/pt/projetos?status=concluido";

describe("LangSwitch", () => {
  it("prerendered markup has no query string, so hydration matches the static HTML", () => {
    const html = renderToString(<Stub initialEntries={[url]} />);
    expect(html).toContain('href="/en/projetos"');
    expect(html).not.toContain("status=concluido");
  });

  it("keeps the current filters once running in the browser", async () => {
    render(<Stub initialEntries={[url]} />);
    expect(await screen.findByRole("link", { name: "EN" })).toHaveAttribute("href", "/en/projetos?status=concluido");
  });
});
