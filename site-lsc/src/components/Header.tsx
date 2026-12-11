import { Link, NavLink, useLocation } from "react-router";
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

export function Header() {
  const { t, href, pick } = useLang();
  const g = getGroup();
  // GitHub Pages serves /pt/ for /pt; NavLink's `end` would miss the home link with the trailing slash.
  const atHome = useLocation().pathname.replace(/\/+$/, "") === href("/");
  const cls = (path: string) => ({ isActive }: { isActive: boolean }) => ((path === "/" ? atHome : isActive) ? "on" : "");
  return (
    <header className="site-header">
      <div className="wrap">
        <Link to={href("/")} className="brand">
          {g.logo ? <img className="brand-logo" src={`${import.meta.env.BASE_URL}${g.logo}`} alt="" /> : <span className="brand-mark" aria-hidden="true">{g.sigla.replace(/[[\]]/g, "").slice(0, 3)}</span>}
          <span className="brand-text">
            <span className="brand-nome">{pick(g, "nome")}</span>
            <span className="brand-sub">{[g.programa, g.universidade].filter(Boolean).join(" / ")} · {g.sigla}</span>
          </span>
        </Link>
        <nav aria-label={t("nav.principal")} className="nav">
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
