import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Shell({ children }: { children: ReactNode }) {
  useReveal();
  return (
    <div className="app">
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
    </div>
  );
}
