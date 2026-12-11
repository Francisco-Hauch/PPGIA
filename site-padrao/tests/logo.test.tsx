import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getGroup } from "../src/lib/data";
import { links } from "../src/root";
import { renderAt } from "./render";

const g = getGroup();
afterEach(() => {
  g.logo = null;
});

describe("group logo", () => {
  it("replaces the initials in the header when set", async () => {
    g.logo = "img/logo.png";
    renderAt("/pt");
    const header = await screen.findByRole("banner");
    const img = header.querySelector("img.brand-logo");
    expect(img?.getAttribute("src")).toMatch(/img\/logo\.png$/);
    expect(img?.getAttribute("alt")).toBe("");
  });

  it("becomes the favicon", () => {
    g.logo = "img/logo.png";
    expect(links()).toContainEqual(expect.objectContaining({ rel: "icon", href: expect.stringMatching(/img\/logo\.png$/) }));
  });

  it("is optional: without it, no favicon link", () => {
    expect(links().find((l) => l.rel === "icon")).toBeUndefined();
  });
});
