import { useState } from "react";
import { Link } from "react-router";
import { useLang } from "../i18n";
import { datasetAuthors, getLine, projectAuthors } from "../lib/data";
import { authorsParts, domainPath, formatDate } from "../lib/format";
import { currentLink } from "../lib/people";
import type { Dataset, Noticia, Pessoa, Projeto, Publicacao, Repo } from "../lib/types";
import { CiteBox } from "./CiteBox";
import { ArrowRight, CodeIcon } from "./Icons";
import { Pic, Tag, delay } from "./ui";

export function ProjectCard({ p, i = 0 }: { p: Projeto; i?: number }) {
  const { t, href, pick } = useLang();
  const line = getLine(p.linha_id);
  const authors = projectAuthors(p.id).map((a) => a.nome.split(" ")[0]).join(", ");
  return (
    <Link to={href(`/projetos/${p.slug}`)} className={`lift card rv ${delay(i)}`}>
      <div className="zoom"><div><Pic src={p.imagem} label={t("common.imagemProjeto")} ratio="16 / 10" /></div></div>
      <div className="card-body">
        <div className="tags">
          {line && <Tag>{pick(line, "titulo")}</Tag>}
          <Tag acc={p.status === "andamento"}>{t(`status.${p.status}`)}</Tag>
        </div>
        <h3 className="card-title">{pick(p, "titulo")}</h3>
        <span className="card-text">{pick(p, "resumo")}</span>
        {authors && (
          <span className="card-meta">
            {t("common.autores")} <strong>{authors}</strong>
          </span>
        )}
        <span className="chip-v">{t("common.verProjeto")} <ArrowRight /></span>
      </div>
    </Link>
  );
}

export function PubRow({ p, i = 0, cite = false }: { p: Publicacao; i?: number; cite?: boolean }) {
  const { t, href } = useLang();
  const [open, setOpen] = useState(false);
  const { lead, member, rest } = authorsParts(p);
  return (
    <article className={`prow rv ${delay(i)}`}>
      <span className="prow-year">{p.ano}</span>
      <div className="prow-main">
        <Link className="pt" to={href(`/publicacoes/${p.slug}`)}>{p.titulo}</Link>
        <span className="prow-authors">
          {member ? <Link className="mem" to={href(`/pesquisadores/${member.slug}`)}>{lead}</Link> : lead}
          {rest && `, ${rest}`}
          {p.veiculo && <> · <em>{p.veiculo}</em></>}
        </span>
        <span className="row-gap-sm">
          {p.doi && <a className="mini" href={`https://doi.org/${p.doi}`}>DOI</a>}
          {p.url_pdf && <a className="mini" href={p.url_pdf}>PDF</a>}
          {p.url_codigo && <a className="mini" href={p.url_codigo}>{t("common.codigo")}</a>}
          {cite ? (
            <button type="button" className={`mini${open ? " on" : ""}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {t("pubs.citarBib")}
            </button>
          ) : (
            <Link className="mini" to={`${href(`/publicacoes/${p.slug}`)}#bibtex`}>{t("common.citar")}</Link>
          )}
        </span>
        {cite && open && <CiteBox p={p} />}
      </div>
      <span className="tag prow-tag">{t(`tipo.${p.tipo}`)}</span>
    </article>
  );
}

export function PersonCard({ p, i = 0 }: { p: Pessoa; i?: number }) {
  const { t, href, pick } = useLang();
  const link = currentLink(p.id);
  const line = getLine(p.linha_id);
  return (
    <Link to={href(`/pesquisadores/${p.slug}`)} className={`lift person rv ${delay(i)}`}>
      <div className="zoom person-pic">
        <div><Pic src={p.foto} label={t("people.foto")} /></div>
        <span className="pov">{t("people.verPerfil")} <ArrowRight /></span>
      </div>
      <span className="person-text">
        <h3 className="person-name">{p.nome}</h3>
        <span className="person-role">
          {link && t(`nivel.${link.nivel}`)}
          {line && ` · ${pick(line, "titulo")}`}
        </span>
      </span>
    </Link>
  );
}

export function NewsCard({ n, i = 0 }: { n: Noticia; i?: number }) {
  const { t, lang, pick } = useLang();
  const body = (
    <>
      <div className="zoom"><div><Pic src={n.imagem} label={t("home.imagemNoticia")} ratio="16 / 9" /></div></div>
      <div className="news-body">
        <span className="news-meta">
          <span className="ndate">{formatDate(n.data, lang)}</span>
          {pick(n, "tag") && <Tag>{pick(n, "tag")}</Tag>}
        </span>
        <span className="ntt">{pick(n, "titulo")}</span>
        <span className="news-text">{pick(n, "resumo")}</span>
        <span className="chip-v">{t("home.lerNoticia")} <ArrowRight /></span>
      </div>
    </>
  );
  const cls = `lift news card rv ${delay(i)}`;
  return n.url ? <a href={n.url} className={cls}>{body}</a> : <div className={cls}>{body}</div>;
}

export function RepoCard({ r }: { r: Repo }) {
  const { t, pick } = useLang();
  return (
    <a className="lift repo" href={r.url} target="_blank" rel="noreferrer">
      <span className="repo-head">
        <span className="repo-id">
          <span className="repo-ic"><CodeIcon /></span>
          <span className="repo-names">
            <strong>{pick(r, "titulo") || r.nome}</strong>
            <span className="repo-url">{domainPath(r.url)}</span>
          </span>
        </span>
        {r.linguagem && <Tag>{r.linguagem}</Tag>}
      </span>
      <span className="card-text">{pick(r, "descricao")}</span>
      <span className="chip-v">{t("project.abrirRepo")} <ArrowRight /></span>
    </a>
  );
}

export function DatasetRow({ d }: { d: Dataset }) {
  const { href, pick } = useLang();
  const authors = datasetAuthors(d.id).map((a) => a.nome.split(" ")[0]);
  const by = authors.length > 1 ? `${authors.slice(0, -1).join(", ")} & ${authors.at(-1)}` : authors[0];
  return (
    <Link className="rowl ds-row" to={`${href("/datasets")}#${d.slug}`}>
      <span className="ds-text">
        <span className="tt">{d.nome}</span>
        <span className="card-text">{[by, d.formato, d.tamanho].filter(Boolean).join(" · ") || pick(d, "descricao")}</span>
      </span>
      {d.licenca ? <Tag acc>{d.licenca}</Tag> : <span />}
      <span className="go"><ArrowRight /></span>
    </Link>
  );
}
