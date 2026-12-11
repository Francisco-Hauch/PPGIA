import { Link, NavLink } from "react-router";
import { useLang, type DictKey } from "../i18n";
import { getGroup } from "../lib/data";
import { SearchIcon } from "./Icons";
import { LangSwitch } from "./LangSwitch";

const NAV: [string, DictKey][] = [
  ["/pesquisadores", "nav.pessoas"],
  ["/projetos", "nav.projetos"],
  ["/publicacoes", "nav.publicacoes"],
  ["/datasets", "nav.datasets"],
  ["/software", "nav.software"],
];

export function Header() {
  const { t, href, pick } = useLang();
  const g = getGroup();
  const cls = ({ isActive }: { isActive: boolean }) => `navl${isActive ? " on" : ""}`;
  return (
    <header className="site-header">
      <div className="wrap">
        <Link to={href("/")} className="brand">
          {g.logo ? <img className="brand-logo" src={`${import.meta.env.BASE_URL}${g.logo}`} alt="" /> : <span className="brand-mark" aria-hidden="true">GP</span>}
          <span className="brand-text">
            <span className="brand-sigla">{g.sigla}</span>
            <span className="brand-nome">{pick(g, "nome")}</span>
          </span>
        </Link>
        <nav aria-label={t("nav.principal")} className="main-nav">
          {NAV.map(([path, key]) => (
            <NavLink key={path} to={href(path)} className={cls}>
              {t(key)}
            </NavLink>
          ))}
          <NavLink to={href("/busca")} className={(s) => `${cls(s)} icon`} aria-label={t("nav.buscar")}>
            <SearchIcon />
          </NavLink>
          <LangSwitch />
        </nav>
      </div>
    </header>
  );
}
