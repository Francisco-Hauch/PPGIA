import { fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useReveal } from "../src/hooks/useReveal";

const observed: Element[] = [];
beforeEach(() => {
  observed.length = 0;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = (el: Element) => observed.push(el);
      unobserve = () => {};
      disconnect = () => {};
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

function Page() {
  useReveal();
  const [later, setLater] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setLater(true)}>more</button>
      <p className="rv">first</p>
      {later && <p className="rv">late</p>}
    </div>
  );
}

describe("useReveal", () => {
  it("also observes .rv elements mounted after the first render (e.g. results after hydration)", async () => {
    const Stub = createRoutesStub([{ path: "/", Component: Page }]);
    const { findByText, getByText, getByRole } = render(<Stub initialEntries={["/"]} />);
    await findByText("first");
    expect(observed).toContain(getByText("first"));
    fireEvent.click(getByRole("button", { name: "more" }));
    await vi.waitFor(() => expect(observed).toContain(getByText("late")));
  });
});
