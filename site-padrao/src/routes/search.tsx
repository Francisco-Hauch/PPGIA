import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { Highlight } from "../components/Highlight";
import { ArrowRight, SearchIcon } from "../components/Icons";
import { DatasetRow, PubRow } from "../components/cards";
import { Pic, SectionHead, Tag } from "../components/ui";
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
        <Link key={p.id} to={href(`/projetos/${p.slug}`)} className="lift sr-project">
          <div className="zoom"><div><Pic src={p.imagem} label={t("common.imagemProjeto")} ratio="16 / 9" /></div></div>
          <div className="sr-project-body">
            <div className="tags">
              {line && <Tag>{pick(line, "titulo")}</Tag>}
              <Tag acc={p.status === "andamento"}>{t(`status.${p.status}`)}</Tag>
            </div>
            <h3 className="sr-project-title"><Highlight text={pick(p, "titulo")} q={nq} /></h3>
            <span className="muted"><Highlight text={pick(p, "resumo")} q={nq} /></span>
            <span className="chip-v">{t("common.verProjeto")} <ArrowRight /></span>
          </div>
        </Link>
      );
    }),
    pessoas: (
      <div className="sr-people">
        {res.pessoas.map((p) => {
          const link = currentLink(p.id);
          return (
            <Link key={p.id} className="rowl sr-person" to={href(`/pesquisadores/${p.slug}`)}>
              <div className="alum-pic"><Pic src={p.foto} label={t("people.foto")} /></div>
              <span className="team-text">
                <span className="tt"><Highlight text={p.nome} q={nq} /></span>
                <span className="muted small">{link && t(`nivel.${link.nivel}`)}</span>
              </span>
              <span className="go"><ArrowRight /></span>
            </Link>
          );
        })}
      </div>
    ),
    publicacoes: res.publicacoes.map((p, i) => <PubRow key={p.id} p={p} i={i} />),
    datasets: <div className="ds-list">{res.datasets.map((d) => <DatasetRow key={d.id} d={d} />)}</div>,
  };

  return (
    <>
      <section className="sr-head">
        <div className="wrap sr-head-in">
          <Breadcrumb bare items={[{ label: t("nav.buscar") }]} />
          <h1 className="sr-h1">
            {q ? <>{total} {t("pubs.resultados")} {t("search.para")} “{q}”</> : t("search.titulo")}
          </h1>
          <form key={q} className="sbox sr-form" role="search" onSubmit={submit}>
            <span className="sbox-ic"><SearchIcon /></span>
            <label htmlFor="qbusca" className="sr-only">{t("search.buscarNoSite")}</label>
            <input id="qbusca" name="q" className="inp sr-inp" type="search" defaultValue={q} placeholder={t("search.placeholder")} />
            <button type="submit" className="btn-s">{t("nav.buscar")}</button>
          </form>
          {q && (
            <div role="group" aria-label={t("search.titulo")} className="filter-row">
              <button type="button" className={`pill${!cat ? " on" : ""}`} aria-pressed={!cat} onClick={() => set("cat", "")}>
                {t("search.tudo")}<span className="n">{pad2(total)}</span>
              </button>
              {CATS.map((c) => (
                <button key={c.id} type="button" className={`pill${cat === c.id ? " on" : ""}`} aria-pressed={cat === c.id} onClick={() => set("cat", c.id)}>
                  {t(c.label)}<span className="n">{pad2(res[c.id].length)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
      <div className="wrap listing sr-results">
        {!q && <p className="empty">{t("search.digite")}</p>}
        {q && total === 0 && <p className="empty">{t("search.vazio")}</p>}
        {CATS.filter((c) => res[c.id].length > 0 && (!cat || cat === c.id)).map((c) => {
          const n = res[c.id].length;
          return (
            <section key={c.id} className="sr-section" aria-label={t(c.label)}>
              <SectionHead eyebrow={t(c.label)} title={`${n} ${t(n === 1 ? c.one : c.many)}`} to={href(c.path)} linkLabel={t("common.verTodos")} />
              {body[c.id]}
            </section>
          );
        })}
      </div>
    </>
  );
}
