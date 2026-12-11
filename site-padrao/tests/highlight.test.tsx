import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Highlight } from "../src/components/Highlight";

describe("Highlight", () => {
  it("marks accent-insensitive matches keeping the original accents", () => {
    const { container } = render(<Highlight text="Braço de Teleoperação e teleoperação" q="teleoperacao" />);
    expect([...container.querySelectorAll("mark")].map((m) => m.textContent)).toEqual(["Teleoperação", "teleoperação"]);
    expect(container.textContent).toBe("Braço de Teleoperação e teleoperação");
  });

  it("renders plain text without a query or a match", () => {
    expect(render(<Highlight text="Café" q="" />).container.innerHTML).toBe("Café");
    expect(render(<Highlight text="Café" q="cha" />).container.querySelector("mark")).toBeNull();
  });
});
