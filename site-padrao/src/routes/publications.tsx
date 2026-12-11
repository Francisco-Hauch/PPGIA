import { type FormEvent, useState } from "react";
import { useSearchParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { SearchIcon } from "../components/Icons";
import { PubRow } from "../components/cards";
import { PageHero } from "../components/ui";
import { translate, useLang, type DictKey } from "../i18n";
import { getPublications } from "../lib/data";
import { pad2 } from "../lib/format";
import { normalize } from "../lib/search";
import type { Publicacao, TipoPub } from "../lib/types";
import type { Route } from "./+types/publications";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "pubs.titulo") }];

/** Type pills as in the design: theses, dissertations and TCCs share one pill. */
const GROUPS: { id: string; label: DictKey; tipos: TipoPub[] }[] = [
  { id: "periodico", label: "tipo.periodico", tipos: ["periodico"] },
  { id: "conferencia", label: "tipo.conferencia", tipos: ["conferencia"] },
  { id: "teses", label: "pubs.teses", tipos: ["tese", "dissertacao", "tcc"] },
  { id: "capitulo", label: "pubs.capitulos", tipos: ["capitulo"] },
  { id: "outro", label: "pubs.outros", tipos: ["outro"] },
];

const matches = (p: Publicacao, q: string) => !q || normalize([p.titulo, p.autores, p.veiculo ?? ""].join(" ")).includes(q);

export default function Publications() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const tipo = params.get("tipo") ?? "";
  const [draft, setDraft] = useState(q);
  const all = getPublications();
  const nq = normalize(q.trim());
  const byText = all.filter((p) => matches(p, nq));
  const group = GROUPS.find((g) => g.id === tipo);
  const shown = group ? byText.filter((p) => group.tipos.includes(p.tipo)) : byText;
  const groups = GROUPS.map((g) => ({ ...g, n: byText.filter((p) => g.tipos.includes(p.tipo)).length })).filter(
    (g) => g.id === tipo || all.some((p) => g.tipos.includes(p.tipo)),
  );
  const years = [...new Set(shown.map((p) => p.ano))].sort((a, b) => b - a);

  const update = (key: "q" | "tipo", value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    update("q", draft.trim());
  };

  return (
    <>
      <PageHero
        crumbs={<Breadcrumb bare items={[{ label: t("pubs.titulo") }]} />}
        title={t("pubs.titulo")}
        intro={t("pubs.intro")}
        count={all.length}
        countLabel={t("stats.publicacoes")}
        photoLabel={t("home.fotoLab")}
      >
        <form className="sbox hero-search" role="search" onSubmit={submit}>
          <span className="sbox-ic"><SearchIcon /></span>
          <label htmlFor="qpub" className="sr-only">{t("pubs.buscar")}</label>
          <input id="qpub" className="inp" type="search" value={draft} placeholder={t("pubs.placeholder")} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" className="btn-s">{t("nav.buscar")}</button>
        </form>
      </PageHero>
      <div className="wrap filters">
        <div className="filter-bar">
          <div role="group" aria-label={t("pubs.tipo")} className="filter-row">
            <span className="eyebrow">{t("pubs.tipo")}</span>
            <button type="button" className={`pill${!group ? " on" : ""}`} aria-pressed={!group} onClick={() => update("tipo", "")}>
              {t("pubs.todos")}<span className="n">{pad2(byText.length)}</span>
            </button>
            {groups.map((g) => (
              <button key={g.id} type="button" className={`pill${tipo === g.id ? " on" : ""}`} aria-pressed={tipo === g.id} onClick={() => update("tipo", g.id)}>
                {t(g.label)}<span className="n">{pad2(g.n)}</span>
              </button>
            ))}
          </div>
          <span className="result-count" aria-live="polite">{pad2(shown.length)} {t("pubs.resultados")}</span>
        </div>
      </div>
      <div className="wrap listing">
        {years.map((y) => (
          <section key={y} className="year-group" aria-labelledby={`y${y}`}>
            <h2 id={`y${y}`} className="year-h">{y}</h2>
            <div>{shown.filter((p) => p.ano === y).map((p, i) => <PubRow key={p.id} p={p} i={i} cite />)}</div>
          </section>
        ))}
        {shown.length === 0 && <div className="empty-box">{t("pubs.vazio")}</div>}
      </div>
    </>
  );
}
