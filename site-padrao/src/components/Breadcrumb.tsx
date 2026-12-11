import { Fragment } from "react";
import { Link } from "react-router";
import { useLang } from "../i18n";

/** Trail starting at "Início". `bare` renders only the <nav> (used inside page heroes). */
export function Breadcrumb({ items, bare = false }: { items: { label: string; to?: string }[]; bare?: boolean }) {
  const { t, href } = useLang();
  const all = [{ label: t("nav.inicio"), to: "/" }, ...items];
  const nav = (
    <nav aria-label={t("nav.trilha")} className={`crumbs${bare ? " bare" : ""}`}>
      {all.map((it, i) => (
        <Fragment key={i}>
          {i > 0 && <> <span className="sep">/</span> </>}
          {it.to !== undefined && i < all.length - 1 ? <Link to={href(it.to)}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
  return bare ? nav : <div className="wrap">{nav}</div>;
}
