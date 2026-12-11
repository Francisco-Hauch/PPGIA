import { useState } from "react";
import { useLang } from "../i18n";
import { downloadBib, toBibtex } from "../lib/bibtex";
import type { Publicacao } from "../lib/types";

/** Copy / download buttons for a publication's BibTeX. `inline` = compact list version with the <pre> below. */
export function CiteButtons({ p, copyLabel }: { p: Publicacao; copyLabel: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toBibtex(p));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the <pre> stays selectable */
    }
  };
  return (
    <span className="mbs">
      <button type="button" className="mb" onClick={copy} aria-live="polite">
        {copied ? t("common.copiado") : copyLabel}
      </button>
      <button type="button" className="mb" onClick={() => downloadBib(p)}>
        {t("common.baixarBib")}
      </button>
    </span>
  );
}

export function CiteBox({ p }: { p: Publicacao }) {
  const { t } = useLang();
  return (
    <div className="cite-box">
      <pre className="bib">{toBibtex(p)}</pre>
      <CiteButtons p={p} copyLabel={t("pubs.copiarBib")} />
    </div>
  );
}
