import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { Highlight } from "../components/Highlight";
import { DatasetRow, PubRow } from "../components/cards";
import { Box, Pic, Tag } from "../components/ui";
import { useUrlParams } from "../hooks/useUrlParams";
import { translate, useLang, type DictKey } from "../i18n";
import { getLine } from "../lib/data";
import { pad2 } from "../lib/format";
import { currentLink } from "../lib/people";
import { normalize, searchAll } from "../lib/search";
import type { Route } from "./+types/search";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "search.titulo") }, { name: "robots", content: "noindex" }];

type Cat = "pessoas" | "projetos" | "publicacoes" | "datasets";
const CATS: { id: Cat; label: DictKey; one: DictKey; many: DictKey; path: string }[] = [
  { id: "pessoas", label: "nav.pessoas", one: "search.pessoa", many: "search.pessoas", path: "/pesquisadores" },
  { id: "projetos", label: "nav.projetos", one: "search.projeto", many: "search.projetos", path: "/projetos" },
  { id: "publicacoes", label: "nav.publicacoes", one: "search.publicacao", many: "search.publicacoes", path: "/publicacoes" },
  { id: "datasets", label: "nav.datasets", one: "search.dataset", many: "search.datasetsN", path: "/datasets" },
];

export default function Search() {
  const { t, lang, href, pick } = useLang();
  const { get, set } = useUrlParams();
  const q = get("q");
  const cat = get("cat") as Cat | "";
  const nq = normalize(q);
  const res = searchAll(q, lang);
  const total = CATS.reduce((s, c) => s + res[c.id].length, 0);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    set("q", String(new FormData(e.currentTarget).get("q") ?? "").trim());
  };
  const body: Record<Cat, ReactNode> = {
    projetos: res.projetos.map((p) => {
      const line = getLine(p.linha_id);
      return (
        <Link key={p.id} to={href(`/projetos/${p.slug}`)} className="row sr-project">
          <div className="sr-img"><Pic src={p.imagem} label={t("common.imagemProjeto")} ratio="16 / 9" /></div>
          <span className="sr-project-body">
            <span className="tags">
              {line && <Tag>{pick(line, "titulo")}</Tag>}
              <Tag acc={p.status === "andamento"}>{t(`status.${p.status}`)}</Tag>
            </span>
            <h3 className="tt t30">{<Highlight text={pick(p, "titulo")} q={nq} />}</h3>
            <span className="muted t18"><Highlight text={pick(p, "resumo")} q={nq} /></span>
          </span>
          <span className="ar mr28" aria-hidden="true">→</span>
        </Link>
      );
    }),
    pessoas: res.pessoas.map((p) => {
      const link = currentLink(p.id);
      return (
        <Link key={p.id} className="row team-row" to={href(`/pesquisadores/${p.slug}`)}>
          <div className="avatar"><Pic src={p.foto} label={t("people.foto")} /></div>
          <span className="col">
            <span className="tt t18 b"><Highlight text={p.nome} q={nq} /></span>
            <span className="k m">{link && t(`nivel.${link.nivel}`)}</span>
          </span>
          <span className="ar" aria-hidden="true">→</span>
        </Link>
      );
    }),
    publicacoes: res.publicacoes.map((p) => <PubRow key={p.id} p={p} />),
    datasets: res.datasets.map((d) => <DatasetRow key={d.id} d={d} />),
  };

  return (
    <>
      <div className="wrap pt56">
        <section className="box rv sr-head">
          <Breadcrumb bare items={[{ label: t("nav.buscar") }]} />
          <h1 className="sr-h1">{q ? <>{total} {t("pubs.resultados")} {t("search.para")} “{q}”</> : t("search.titulo")}</h1>
          <form key={q} className="srch" role="search" onSubmit={submit}>
            <label htmlFor="qbusca" className="sr-only">{t("search.buscarNoSite")}</label>
            <input id="qbusca" name="q" type="search" defaultValue={q} placeholder={t("search.placeholder")} />
            <button type="submit">{t("nav.buscar")}</button>
          </form>
          {q && (
            <div role="group" aria-label={t("search.titulo")} className="pills">
              <button type="button" className={`pl${!cat ? " on" : ""}`} aria-pressed={!cat} onClick={() => set("cat", "")}>
                {t("search.tudo")}<span className="n">{pad2(total)}</span>
              </button>
              {CATS.map((c) => (
                <button key={c.id} type="button" className={`pl${cat === c.id ? " on" : ""}`} aria-pressed={cat === c.id} onClick={() => set("cat", c.id)}>
                  {t(c.label)}<span className="n">{pad2(res[c.id].length)}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
      {!q && <div className="wrap mt48"><div className="box box-p muted">{t("search.digite")}</div></div>}
      {q && total === 0 && <div className="wrap mt48"><div className="box box-p muted">{t("search.vazio")}</div></div>}
      {CATS.filter((c) => res[c.id].length > 0 && (!cat || cat === c.id)).map((c) => {
        const n = res[c.id].length;
        return (
          <div key={c.id} className="wrap mt48">
            <Box title={`${n} ${t(n === 1 ? c.one : c.many)}`} label={t(c.label)} link={{ to: href(c.path), label: t("common.verTodos") }} className="rv">
              {body[c.id]}
            </Box>
          </div>
        );
      })}
    </>
  );
}
