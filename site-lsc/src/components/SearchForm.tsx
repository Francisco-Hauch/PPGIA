import { useId, useState } from "react";
import { useNavigate } from "react-router";
import { useLang } from "../i18n";

/** Site-wide search box; submits to /:lang/busca?q=… */
export function SearchForm({ initial = "", className = "", autoFocus = false }: { initial?: string; className?: string; autoFocus?: boolean }) {
  const { t, href } = useLang();
  const navigate = useNavigate();
  const [q, setQ] = useState(initial);
  const id = useId();
  return (
    <form
      role="search"
      className={`srch ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        void navigate(`${href("/busca")}?q=${encodeURIComponent(q.trim())}`);
      }}
    >
      <label htmlFor={id} className="sr-only">{t("search.buscarNoSite")}</label>
      <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search.placeholder")} autoFocus={autoFocus} />
      <button type="submit">{t("nav.buscar")}</button>
    </form>
  );
}
