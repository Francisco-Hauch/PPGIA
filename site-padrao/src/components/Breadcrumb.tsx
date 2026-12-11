import { Fragment } from "react";
import { Link } from "react-router";
import { useLang } from "../i18n";

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  const { t, href } = useLang();
  const all = [{ label: t("nav.inicio"), to: "/" }, ...items];
  return (
    <div className="wrap">
      <nav aria-label={t("nav.trilha")} className="crumbs">
        {all.map((it, i) => (
          <Fragment key={i}>
            {i > 0 && <> <span className="sep">/</span> </>}
            {it.to !== undefined && i < all.length - 1 ? <Link to={href(it.to)}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </Fragment>
        ))}
      </nav>
    </div>
  );
}
