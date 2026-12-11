import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
    </div>
  );
}
