import { Link, useLocation } from "react-router";
import { useHydrated } from "../hooks/useUrlParams";
import { LANGS, swapLang, useLang } from "../i18n";

export function LangSwitch() {
  const { lang, t } = useLang();
  const { pathname, search } = useLocation();
  // Prerendered HTML has no query string; add it only after hydration so the markup matches.
  const query = useHydrated() ? search : "";
  return (
    <div role="group" aria-label={t("nav.idioma")} className="lang">
      {LANGS.map((l) => (
        <Link key={l} to={swapLang(pathname, l) + query} aria-current={l === lang} hrefLang={l} lang={l}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
