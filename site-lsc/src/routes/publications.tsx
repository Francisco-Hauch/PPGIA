import type { FormEvent } from "react";
import { Breadcrumb } from "../components/Breadcrumb";
import { PubRow } from "../components/cards";
import { Box, PageHero } from "../components/ui";
import { useUrlParams } from "../hooks/useUrlParams";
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
  const { get, set: update } = useUrlParams();
  const q = get("q");
  const tipo = get("tipo");
  const all = getPublications();
  const nq = normalize(q.trim());
  const byText = all.filter((p) => matches(p, nq));
  const group = GROUPS.find((g) => g.id === tipo);
  const shown = group ? byText.filter((p) => group.tipos.includes(p.tipo)) : byText;
  const groups = GROUPS.map((g) => ({ ...g, n: byText.filter((p) => g.tipos.includes(p.tipo)).length })).filter(
    (g) => g.id === tipo || all.some((p) => g.tipos.includes(p.tipo)),
  );
  const years = [...new Set(shown.map((p) => p.ano))].sort((a, b) => b - a);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    update("q", String(new FormData(e.currentTarget).get("q") ?? "").trim());
  };

  return (
    <>
      <PageHero crumbs={<Breadcrumb bare items={[{ label: t("pubs.titulo") }]} />} title={t("pubs.titulo")} intro={t("pubs.intro")} count={all.length} countLabel={t("stats.publicacoes")}>
        <form key={q} className="srch hero-srch" role="search" onSubmit={submit}>
          <label htmlFor="qpub" className="sr-only">{t("pubs.buscar")}</label>
          <input id="qpub" name="q" type="search" defaultValue={q} placeholder={t("pubs.placeholder")} />
          <button type="submit">{t("nav.buscar")}</button>
        </form>
      </PageHero>
      <div className="wrap pt40 frow between">
        <div className="frow">
          <span className="k m">// {t("pubs.tipo")}</span>
          <div role="group" aria-label={t("pubs.tipo")} className="pills">
            <button type="button" className={`pl${!group ? " on" : ""}`} aria-pressed={!group} onClick={() => update("tipo", "")}>
              {t("pubs.todos")}<span className="n">{pad2(byText.length)}</span>
            </button>
            {groups.map((g) => (
              <button key={g.id} type="button" className={`pl${tipo === g.id ? " on" : ""}`} aria-pressed={tipo === g.id} onClick={() => update("tipo", g.id)}>
                {t(g.label)}<span className="n">{pad2(g.n)}</span>
              </button>
            ))}
          </div>
        </div>
        <span className="k m" aria-live="polite">{pad2(shown.length)} {t("pubs.resultados")}</span>
      </div>
      {years.map((y) => (
        <div key={y} className="wrap mt40">
          <Box title={String(y)} mono>
            {shown.filter((p) => p.ano === y).map((p) => <PubRow key={p.id} p={p} cite />)}
          </Box>
        </div>
      ))}
      {shown.length === 0 && (
        <div className="wrap mt40">
          <div className="box box-p muted">{t("pubs.vazio")}</div>
        </div>
      )}
    </>
  );
}
