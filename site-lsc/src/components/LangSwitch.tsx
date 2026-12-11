import { Link, useLocation } from "react-router";
import { LANGS, swapLang, useLang } from "../i18n";

export function LangSwitch() {
  const { lang, t } = useLang();
  const { pathname, search } = useLocation();
  return (
    <div role="group" aria-label={t("nav.idioma")} className="lang">
      {LANGS.map((l) => (
        <Link key={l} to={swapLang(pathname, l) + search} aria-current={l === lang} hrefLang={l} lang={l}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
