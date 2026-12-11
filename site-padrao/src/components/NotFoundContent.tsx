import { Link } from "react-router";
import { useLang } from "../i18n";
import { ArrowRight } from "./Icons";
import { SearchForm } from "./SearchForm";

export function NotFoundContent() {
  const { t, href } = useLang();
  return (
    <div className="wrap nf">
      <div className="nf-grid">
        <div className="nf-text">
          <span className="eyebrow acc">{t("notfound.erro")}</span>
          <h1 className="rv nf-h1">{t("notfound.h1")}</h1>
          <p className="rv d1 lead">{t("notfound.texto")}</p>
          <SearchForm className="rv d2" />
          <div className="row-gap">
            <Link className="btn-f" to={href("/")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>{" "}
              {t("notfound.voltar")}
            </Link>
            <Link className="btn-o" to={href("/publicacoes")}>
              {t("notfound.verPubs")}
              <span className="ic"><ArrowRight /></span>
            </Link>
          </div>
        </div>
        <div className="rv d2 nf-art">
          <svg role="img" aria-label={t("notfound.ilustracao")} viewBox="0 0 520 360" width="100%">
            <rect x="0" y="0" width="520" height="360" rx="16" fill="#F3E4E7" />
            <rect x="0" y="280" width="520" height="80" fill="#E2C9CF" />
            <g stroke="#1C1917" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="170" y="190" width="200" height="90" rx="40" fill="#FFFFFF" />
              <circle cx="210" cy="285" r="22" fill="#1C1917" />
              <circle cx="330" cy="285" r="22" fill="#1C1917" />
              <rect x="250" y="166" width="40" height="26" rx="6" fill="#7D0126" />
              <circle cx="230" cy="230" r="8" fill="#1C1917" />
              <circle cx="310" cy="230" r="8" fill="#1C1917" />
              <path d="M248 258 q22 -12 44 0" fill="none" />
              <path d="M270 166 v-30" fill="none" />
              <circle cx="270" cy="130" r="8" fill="#7D0126" />
            </g>
            <text x="400" y="120" fontFamily="Source Serif 4, Georgia, serif" fontSize="72" fontWeight="600" fill="#7D0126">?</text>
            <text x="110" y="110" fontFamily="Source Serif 4, Georgia, serif" fontSize="48" fontWeight="600" fill="#1C1917" opacity=".35">?</text>
          </svg>
        </div>
      </div>
    </div>
  );
}
