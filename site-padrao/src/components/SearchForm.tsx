import { useId, useState } from "react";
import { useNavigate } from "react-router";
import { useLang } from "../i18n";
import { SearchIcon } from "./Icons";

/** Site-wide search box; submits to /:lang/busca?q=… */
export function SearchForm({ initial = "", className = "", autoFocus = false }: { initial?: string; className?: string; autoFocus?: boolean }) {
  const { t, href } = useLang();
  const navigate = useNavigate();
  const [q, setQ] = useState(initial);
  const id = useId();
  return (
    <form
      role="search"
      className={`sbox ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        navigate(`${href("/busca")}?q=${encodeURIComponent(q.trim())}`);
      }}
    >
      <span className="muted" style={{ display: "flex" }}><SearchIcon /></span>
      <label htmlFor={id} className="sr-only">{t("search.buscarNoSite")}</label>
      <input id={id} className="inp" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search.placeholder")} autoFocus={autoFocus} />
      <button type="submit" className="btn-s btn-solid">{t("nav.buscar")}</button>
    </form>
  );
}
