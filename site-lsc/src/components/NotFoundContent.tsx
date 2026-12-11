import { Link } from "react-router";
import { useLang } from "../i18n";
import { SearchForm } from "./SearchForm";

export function NotFoundContent() {
  const { t, href } = useLang();
  return (
    <div className="wrap pt56">
      <section className="box rv nf">
        <div className="nf-text">
          <span className="k">// {t("notfound.erro")}</span>
          <h1 className="h1 nf-h1">{t("notfound.h1")}</h1>
          <p className="lead">{t("notfound.texto")}</p>
          <SearchForm />
          <span className="btns">
            <Link className="b1" to={href("/")}>← {t("notfound.voltar")}</Link>
            <Link className="b2" to={href("/publicacoes")}>{t("notfound.verPubs")} →</Link>
          </span>
        </div>
        <div className="nf-art">
          <svg role="img" aria-label={t("notfound.ilustracao")} viewBox="0 0 520 360" width="100%">
            <rect x="0" y="0" width="520" height="360" rx="16" fill="#F3E4E7" />
            <rect x="0" y="280" width="520" height="80" fill="#E2C9CF" />
            <g stroke="#1B222C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="170" y="190" width="200" height="90" rx="40" fill="#FFFFFF" />
              <circle cx="210" cy="285" r="22" fill="#1B222C" />
              <circle cx="330" cy="285" r="22" fill="#1B222C" />
              <rect x="250" y="166" width="40" height="26" rx="6" fill="#781D32" />
              <circle cx="230" cy="230" r="8" fill="#1B222C" />
              <circle cx="310" cy="230" r="8" fill="#1B222C" />
              <path d="M248 258 q22 -12 44 0" fill="none" />
              <path d="M270 166 v-30" fill="none" />
              <circle cx="270" cy="130" r="8" fill="#781D32" />
            </g>
            <text x="400" y="120" fontFamily="JetBrains Mono, monospace" fontSize="72" fontWeight="600" fill="#781D32">?</text>
            <text x="110" y="110" fontFamily="JetBrains Mono, monospace" fontSize="48" fontWeight="600" fill="#1B222C" opacity=".35">?</text>
          </svg>
        </div>
      </section>
    </div>
  );
}
