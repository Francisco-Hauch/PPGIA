import { useState } from "react";
import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { PersonCard } from "../components/cards";
import { Box, PageHero, Pic } from "../components/ui";
import { translate, useLang } from "../i18n";
import { getAlumni, groupByLevel, NIVEIS, trajectory } from "../lib/people";
import { pad2 } from "../lib/format";
import type { Nivel } from "../lib/types";
import type { Route } from "./+types/people";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "people.titulo") }];

export default function People() {
  const { t, href, pick } = useLang();
  const groups = groupByLevel();
  const levels = NIVEIS.filter((n) => groups[n].length > 0);
  const total = levels.reduce((s, n) => s + groups[n].length, 0);
  const [filter, setFilter] = useState<Nivel | "all">("all");
  const alumni = getAlumni();
  const pathOf = (id: number) =>
    trajectory(id).map((v) => `${t(`nivel.${v.nivel}`)} ${v.ano_entrada}–${v.ano_saida ?? t("common.atual")}`).join(" → ");

  return (
    <>
      <PageHero crumbs={<Breadcrumb bare items={[{ label: t("people.titulo") }]} />} title={t("people.titulo")} intro={t("people.intro")} count={total} countLabel={t("people.total")} />
      <div className="wrap pt40 frow">
        <span className="k m">// {t("people.nivel")}</span>
        <div role="group" aria-label={t("people.todos")} className="pills">
          {(["all", ...levels] as const).map((n) => (
            <button key={n} type="button" className={`pl${filter === n ? " on" : ""}`} aria-pressed={filter === n} onClick={() => setFilter(n)}>
              {n === "all" ? t("people.todos") : t(`nivel.${n}`)}
              <span className="n">{pad2(n === "all" ? total : groups[n].length)}</span>
            </button>
          ))}
        </div>
      </div>
      {levels
        .filter((n) => filter === "all" || filter === n)
        .map((n) => (
          <div key={n} className="wrap mt48">
            <Box title={t(`nivel.${n}`)} side={<span className="k light">{pad2(groups[n].length)}</span>} className="rv">
              <div className="cells fill people-cells">
                {groups[n].map((p, i) => <PersonCard key={p.id} p={p} i={i} />)}
              </div>
            </Box>
          </div>
        ))}
      {alumni.length > 0 && (
        <div className="wrap mt48">
          <Box title={t("people.egressos")} side={<span className="k light">{t("people.egressosTitulo")} · {pad2(alumni.length)}</span>} className="rv">
            {alumni.map((p) => (
              <Link key={p.id} className="row alum" to={href(`/pesquisadores/${p.slug}`)}>
                <div className="avatar"><Pic src={p.foto} label={t("people.foto")} /></div>
                <span className="tt t18 b">{p.nome}</span>
                <span className="k m">{pathOf(p.id)}</span>
                <span>{pick(p, "destino") && <><span className="muted">{t("people.paraOnde")}</span> {pick(p, "destino")}</>}</span>
                <span className="ar" aria-hidden="true">→</span>
              </Link>
            ))}
          </Box>
        </div>
      )}
    </>
  );
}
