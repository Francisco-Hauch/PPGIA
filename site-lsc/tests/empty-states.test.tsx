import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import raw from "../src/generated/data.json";
import { renderAt } from "./render";

// The real seed may have no news or datasets yet; pages must still read well.
const db = raw as unknown as Record<"datasets" | "noticias", unknown[]>;
const saved = { datasets: [...db.datasets], noticias: [...db.noticias] };
afterEach(() => {
  db.datasets.splice(0, db.datasets.length, ...saved.datasets);
  db.noticias.splice(0, db.noticias.length, ...saved.noticias);
});

describe("empty states", () => {
  it("Datasets says that none are published yet", async () => {
    db.datasets.splice(0);
    renderAt("/pt/datasets");
    expect(await screen.findByText(/Os datasets do grupo serão publicados aqui em breve\./)).toBeInTheDocument();
  });

  it("Home hides the news section when there is no news", async () => {
    db.noticias.splice(0);
    renderAt("/pt");
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByRole("region", { name: "Notícias" })).toBeNull();
  });

  it("Home never labels real news as samples", async () => {
    renderAt("/pt");
    await screen.findByRole("heading", { level: 1 });
    expect(screen.queryByText(/Notícias de exemplo/)).toBeNull();
  });
});
