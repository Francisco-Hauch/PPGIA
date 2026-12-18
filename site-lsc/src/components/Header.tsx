import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useHydrated } from "../hooks/useUrlParams";
import { useLang, type DictKey } from "../i18n";
import { getGroup } from "../lib/data";
import { LangSwitch } from "./LangSwitch";

const NAV: [string, DictKey][] = [
  ["/", "nav.inicio"],
  ["/pesquisadores", "nav.pessoas"],
  ["/projetos", "nav.projetos"],
  ["/publicacoes", "nav.publicacoes"],
  ["/datasets", "nav.datasets"],
  ["/software", "nav.software"],
  ["/busca", "nav.buscar"],
];

const NAV_ID = "menu-principal";

export function Header() {
  const { t, href, pick } = useLang();
  const g = getGroup();
  const { pathname } = useLocation();
  // The collapsible menu needs JS: the prerendered HTML keeps the nav visible until hydration.
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  // Navigating closes the menu (state adjusted during render, not in an effect).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  // Translucent bar once the page scrolls.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // GitHub Pages serves /pt/ for /pt; NavLink's `end` would miss the home link with the trailing slash.
  const atHome = pathname.replace(/\/+$/, "") === href("/");
  const cls = (path: string) => ({ isActive }: { isActive: boolean }) => ((path === "/" ? atHome : isActive) ? "on" : "");
  return (
    <header className={["site-header", hydrated && "js-menu", scrolled && "scrolled"].filter(Boolean).join(" ")}>
      <div className="wrap">
        <Link to={href("/")} className="brand">
          {g.logo ? <img className="brand-logo" src={`${import.meta.env.BASE_URL}${g.logo}`} alt="" /> : <span className="brand-mark" aria-hidden="true">{g.sigla.replace(/[[\]]/g, "").slice(0, 3)}</span>}
          <span className="brand-text">
            <span className="brand-nome">{pick(g, "nome")}</span>
            <span className="brand-sub">{[g.programa, g.universidade].filter(Boolean).join(" / ")} · {g.sigla}</span>
          </span>
        </Link>
        {hydrated && (
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls={NAV_ID} onClick={() => setOpen((o) => !o)}>
            <span className="menu-ic" aria-hidden="true" />
            {t("nav.menu")}
          </button>
        )}
        {/* Any link tap closes the menu, also the current page's (no route change then). */}
        <nav id={NAV_ID} aria-label={t("nav.principal")} className={open ? "nav open" : "nav"} onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}>
          {NAV.map(([path, key]) => (
            <NavLink key={path} to={href(path)} end={path === "/"} className={cls(path)}>
              {t(key)}
            </NavLink>
          ))}
          <LangSwitch />
        </nav>
      </div>
    </header>
  );
}
