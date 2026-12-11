/** Small presentational pieces shared by every page (markup and classes from the Padrão designs). */
import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "./Icons";

export const Tag = ({ children, acc = false }: { children: ReactNode; acc?: boolean }) => (
  <span className={`tag${acc ? " acc" : ""}`}>{children}</span>
);

/** Photo slot: the real image when there is one, otherwise the design's labelled placeholder. */
export function Pic({ src, label, ratio = "1 / 1", className = "" }: { src?: string | null; label: string; ratio?: string; className?: string }) {
  const base = import.meta.env.BASE_URL;
  return src ? (
    <img className={`pic ${className}`} src={`${base}${src}`} alt={label} style={{ aspectRatio: ratio }} loading="lazy" />
  ) : (
    <div className={`pic pic-empty ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={label}>
      {label}
    </div>
  );
}

export const BtnO = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link className={`btn-o ${className}`} to={to}>
    {children}
    <span className="ic"><ArrowRight /></span>
  </Link>
);

export const ExtBtnO = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="btn-o btn-wide" href={href} target="_blank" rel="noreferrer">
    {children}
    <span className="ic"><ArrowRight /></span>
  </a>
);

/** Section heading: eyebrow + h2, optionally the whole row links to a listing (design's `.sec-h`). */
export function SectionHead({ eyebrow, title, id, to, linkLabel, acc = false }: { eyebrow: string; title: string; id?: string; to?: string; linkLabel?: string; acc?: boolean }) {
  const inner = (
    <div className="sh-text">
      <span className={`eyebrow${acc ? " acc" : ""}`}>{eyebrow}</span>
      <h2 id={id} className="h2">{title}</h2>
    </div>
  );
  if (!to) return <div className="sh">{inner}</div>;
  return (
    <Link className="sec-h sh" to={to} aria-label={linkLabel}>
      {inner}
      <span className="btn-o">
        {linkLabel}
        <span className="ic"><ArrowRight /></span>
      </span>
    </Link>
  );
}

/** Hero for listing pages: blurred photo slot behind breadcrumb, h1, intro and a big counter. */
export function PageHero({ crumbs, title, intro, count, countLabel, photoLabel, children }: { crumbs: ReactNode; title: string; intro: string; count?: number; countLabel?: string; photoLabel: string; children?: ReactNode }) {
  return (
    <section className="phero">
      <div className="hero-photo" aria-hidden="true">{photoLabel}</div>
      <div className="hero-veil" />
      <div className="wrap phero-in">
        <div className="phero-row">
          <div className="phero-text">
            {crumbs}
            <h1 className="rv h1-page">{title}</h1>
            <p className="rv d1 phero-intro">{intro}</p>
            {children}
          </div>
          {count !== undefined && (
            <div className="phero-count">
              <span className="big-num">{String(count).padStart(2, "0")}</span>
              <span className="muted small">{countLabel}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export const delay = (i: number) => `d${(i % 5) + 1}`;
