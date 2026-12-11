import { useState } from "react";
import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { ArrowRight } from "../components/Icons";
import { PersonCard } from "../components/cards";
import { PageHero, Pic } from "../components/ui";
import { translate, useLang } from "../i18n";
import { getAlumni, groupByLevel, NIVEIS, trajectory } from "../lib/people";
import { pad2 } from "../lib/format";
import type { Nivel } from "../lib/types";
import type { Route } from "./+types/people";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "people.titulo") }];

export default function People() {
  const { t, lang, href, pick } = useLang();
  const groups = groupByLevel();
  const levels = NIVEIS.filter((n) => groups[n].length > 0);
  const total = levels.reduce((s, n) => s + groups[n].length, 0);
  const [filter, setFilter] = useState<Nivel | "all">("all");
  const alumni = getAlumni();
  const pathOf = (id: number) =>
    trajectory(id).map((v) => `${t(`nivel.${v.nivel}`)} ${v.ano_entrada}–${v.ano_saida ?? t("common.atual")}`).join(" → ");

  return (
    <>
      <PageHero
        crumbs={<Breadcrumb bare items={[{ label: t("people.titulo") }]} />}
        title={t("people.titulo")}
        intro={t("people.intro")}
        count={total}
        countLabel={t("people.total")}
        photoLabel={t("home.fotoEquipe")}
      />
      <div className="wrap filters">
        <div role="group" aria-label={t("people.todos")} className="filter-row">
          {(["all", ...levels] as const).map((n) => (
            <button key={n} type="button" className={`pill${filter === n ? " on" : ""}`} aria-pressed={filter === n} onClick={() => setFilter(n)}>
              {n === "all" ? t("people.todos") : t(`nivel.${n}`)}
              <span className="n">{pad2(n === "all" ? total : groups[n].length)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="wrap">
        {levels
          .filter((n) => filter === "all" || filter === n)
          .map((n) => (
            <section key={n} className="level" aria-labelledby={`lv-${n}`}>
              <div className="level-head">
                <h2 id={`lv-${n}`} className="level-h2">{t(`nivel.${n}`)}</h2>
                <span className="level-n">{pad2(groups[n].length)}</span>
              </div>
              <div className="people-grid">
                {groups[n].map((p, i) => <PersonCard key={p.id} p={p} i={i} />)}
              </div>
            </section>
          ))}
      </div>
      {alumni.length > 0 && (
        <section className="alumni" aria-labelledby="egressos">
          <div className="wrap">
            <div className="sh">
              <div className="sh-text">
                <span className="eyebrow">{t("people.egressos")}</span>
                <h2 id="egressos" className="h2">{t("people.egressos")}</h2>
              </div>
              <span className="level-n">{pad2(alumni.length)}</span>
            </div>
            <p className="muted" style={{ marginTop: -16 }}>{t("people.egressosTitulo")}</p>
            {alumni.map((p) => (
              <Link key={p.id} className="rowl alum" to={href(`/pesquisadores/${p.slug}`)} lang={lang === "en" ? "en" : undefined}>
                <div className="alum-pic"><Pic src={p.foto} label={t("people.foto")} /></div>
                <span className="tt">{p.nome}</span>
                <span className="alum-path">{pathOf(p.id)}</span>
                <span className="alum-dest">
                  {pick(p, "destino") && <><span className="muted">{t("people.paraOnde")}</span> {pick(p, "destino")}</>}
                </span>
                <span className="go"><ArrowRight /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
