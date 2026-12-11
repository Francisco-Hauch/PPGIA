import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useParams } from "react-router";
import type { ReactNode } from "react";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/design.css";
import "./styles/pages.css";
import { getGroup } from "./lib/data";
import type { Route } from "./+types/root";
import NotFound from "./routes/not-found";

/** The group logo, when set, is also the favicon. */
export function links() {
  const { logo } = getGroup();
  return logo ? [{ rel: "icon", href: `${import.meta.env.BASE_URL}${logo}` }] : [];
}

export function Layout({ children }: { children: ReactNode }) {
  const { lang } = useParams();
  return (
    <html lang={lang === "en" ? "en" : "pt-BR"}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return <pre style={{ padding: 24 }}>{error instanceof Error ? error.message : "Erro"}</pre>;
}
