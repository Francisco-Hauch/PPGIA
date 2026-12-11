/** LSC building blocks: bordered boxes with a dark title bar, cell grids, square buttons. */
import { useId, type ReactNode } from "react";
import { Link } from "react-router";

export const Tag = ({ children, acc = false }: { children: ReactNode; acc?: boolean }) => (
  <span className={`tg${acc ? " w" : ""}`}>{children}</span>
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

type BtnProps = { children: ReactNode; className?: string };
/** Filled wine button (internal link). */
export const B1 = ({ to, children, className = "" }: BtnProps & { to: string }) => <Link className={`b1 ${className}`} to={to}>{children} →</Link>;
/** Outlined button (internal link). */
export const B2 = ({ to, children, className = "" }: BtnProps & { to: string }) => <Link className={`b2 ${className}`} to={to}>{children} →</Link>;
/** Outlined button to an external URL. */
export const XB2 = ({ href, children, className = "" }: BtnProps & { href: string }) => (
  <a className={`b2 ${className}`} href={href} target="_blank" rel="noreferrer">{children} →</a>
);

/**
 * Section box: dark `.bar` with the h2, an optional link or side note, then the content.
 * `label` overrides the accessible name of the region (defaults to the h2).
 */
export function Box({ title, label, link, side, id, className = "", children, mono = false }: {
  title: ReactNode; label?: string; link?: { to: string; label: string }; side?: ReactNode; id?: string; className?: string; children: ReactNode; mono?: boolean;
}) {
  const hid = useId();
  return (
    <section id={id} className={`box ${className}`} aria-label={label} aria-labelledby={label ? undefined : hid}>
      <div className="bar">
        <h2 id={hid} className={mono ? "mono" : undefined}>{title}</h2>
        {link && <Link to={link.to}>{link.label} →</Link>}
        {side}
      </div>
      {children}
    </section>
  );
}

/** Listing-page hero: breadcrumb, h1, intro (+ children) and the dark "// total" panel. */
export function PageHero({ crumbs, title, intro, count, countLabel, children }: {
  crumbs: ReactNode; title: string; intro: string; count?: number; countLabel?: string; children?: ReactNode;
}) {
  return (
    <div className="wrap pt56">
      <section className="box rv hero-box">
        <div className="hero-main">
          {crumbs}
          <h1 className="h1">{title}</h1>
          <p className="lead">{intro}</p>
          {children}
        </div>
        {count !== undefined && (
          <div className="total">
            <span className="k p">// total</span>
            <span className="total-n">{String(count).padStart(2, "0")}</span>
            <span className="k light">{countLabel}</span>
          </div>
        )}
      </section>
    </div>
  );
}

export const delay = (i: number) => `d${(i % 3) + 1}`;
