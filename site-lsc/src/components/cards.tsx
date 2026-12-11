import { useState } from "react";
import { Link } from "react-router";
import { useLang } from "../i18n";
import { datasetAuthors, getLine, projectAuthors } from "../lib/data";
import { authorsParts, domainPath } from "../lib/format";
import { currentLink } from "../lib/people";
import type { Dataset, Noticia, Pessoa, Projeto, Publicacao, Repo } from "../lib/types";
import { CiteBox } from "./CiteBox";
import { CodeIcon } from "./Icons";
import { Pic, Tag, delay } from "./ui";

const Ar = () => <span className="ar" aria-hidden="true">→</span>;

export function ProjectCard({ p, i = 0 }: { p: Projeto; i?: number }) {
  const { t, href, pick } = useLang();
  const line = getLine(p.linha_id);
  const authors = projectAuthors(p.id).map((a) => a.nome.split(" ")[0]).join(", ");
  return (
    <Link to={href(`/projetos/${p.slug}`)} className={`cell flush rv ${delay(i)}`}>
      <div className="img"><div><Pic src={p.imagem} label={t("common.imagemProjeto")} ratio="16 / 10" /></div></div>
      <div className="cell-body">
        <Ar />
        <span className="tags">
          {line && <Tag>{pick(line, "titulo")}</Tag>}
          <Tag acc={p.status === "andamento"}>{t(`status.${p.status}`)}</Tag>
        </span>
        <h3 className="tt t28">{pick(p, "titulo")}</h3>
        <span className="muted t18">{pick(p, "resumo")}</span>
        {authors && <span className="k m">{t("common.autores").replace(":", "").toLowerCase()} · <span className="ink">{authors}</span></span>}
      </div>
    </Link>
  );
}

export function PubRow({ p, cite = false }: { p: Publicacao; i?: number; cite?: boolean }) {
  const { t, href } = useLang();
  const [open, setOpen] = useState(false);
  const { lead, member, rest } = authorsParts(p);
  return (
    <article className="row pub-row">
      <div className="pub-main">
        <Link className="tt pub-t" to={href(`/publicacoes/${p.slug}`)}>{p.titulo}</Link>
        <span className="muted t18">
          {member ? <Link className="mem" to={href(`/pesquisadores/${member.slug}`)}>{lead}</Link> : lead}
          {rest && `, ${rest}`}
          {p.veiculo && <> · <em>{p.veiculo}</em></>}
        </span>
        <span className="mbs">
          {p.doi && <a className="mb" href={`https://doi.org/${p.doi}`}>DOI</a>}
          {p.url_pdf && <a className="mb" href={p.url_pdf}>PDF</a>}
          {p.url_codigo && <a className="mb" href={p.url_codigo}>{t("common.codigo")}</a>}
          {cite ? (
            <button type="button" className={`mb${open ? " on" : ""}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {t("pubs.citarBib")}
            </button>
          ) : (
            <Link className="mb" to={`${href(`/publicacoes/${p.slug}`)}#bibtex`}>{t("common.citar")}</Link>
          )}
        </span>
        {cite && open && <CiteBox p={p} />}
      </div>
      <span className="pub-side">
        <span className="k m">{p.ano}</span>
        <Tag>{t(`tipo.${p.tipo}`)}</Tag>
      </span>
    </article>
  );
}

export function PersonCard({ p, i = 0 }: { p: Pessoa; i?: number }) {
  const { t, href, pick } = useLang();
  const link = currentLink(p.id);
  const line = getLine(p.linha_id);
  return (
    <Link to={href(`/pesquisadores/${p.slug}`)} className={`cell flush rv ${delay(i)}`}>
      <div className="img rel">
        <div><Pic src={p.foto} label={t("people.foto")} /></div>
        <span className="pov">{t("people.verPerfil")} →</span>
      </div>
      <div className="cell-body sm">
        <h3 className="tt t20">{p.nome}</h3>
        <span className="k m">
          {link && t(`nivel.${link.nivel}`)}
          {line && ` · ${pick(line, "titulo")}`}
        </span>
      </div>
    </Link>
  );
}

export function NewsCard({ n, i = 0 }: { n: Noticia; i?: number }) {
  const { t, pick } = useLang();
  const [y, m, d] = n.data.split("-");
  const body = (
    <>
      <div className="img"><div><Pic src={n.imagem} label={t("home.imagemNoticia")} ratio="16 / 9" /></div></div>
      <div className="cell-body">
        <Ar />
        <span className="k">{`${d}.${m}.${y}`}{pick(n, "tag") && ` · ${pick(n, "tag")}`}</span>
        <span className="tt t28">{pick(n, "titulo")}</span>
        <span className="muted t18">{pick(n, "resumo")}</span>
      </div>
    </>
  );
  const cls = `cell flush rv ${delay(i)}`;
  return n.url ? <a href={n.url} className={cls}>{body}</a> : <div className={cls}>{body}</div>;
}

export function RepoCard({ r }: { r: Repo }) {
  const { t, pick } = useLang();
  return (
    <a className="cell repo" href={r.url} target="_blank" rel="noreferrer" aria-label={`${pick(r, "titulo") || r.nome} — ${t("project.abrirRepo")}`}>
      <Ar />
      <span className="repo-id">
        <span className="ic-sq"><CodeIcon /></span>
        <span className="repo-names">
          <strong className="tt t22">{pick(r, "titulo") || r.nome}</strong>
          <span className="k m nocase">{domainPath(r.url)}</span>
        </span>
      </span>
      <span className="muted t18">{pick(r, "descricao")}</span>
      {r.linguagem && <span className="self-start"><Tag>{r.linguagem}</Tag></span>}
    </a>
  );
}

export function DatasetRow({ d }: { d: Dataset }) {
  const { href, pick } = useLang();
  const authors = datasetAuthors(d.id).map((a) => a.nome.split(" ")[0]);
  const by = authors.length > 1 ? `${authors.slice(0, -1).join(", ")} & ${authors.at(-1)}` : authors[0];
  return (
    <Link className="row ds-row" to={`${href("/datasets")}#${d.slug}`}>
      <span className="col">
        <span className="tt t20 b">{d.nome}</span>
        <span className="muted">{[by, d.formato, d.tamanho].filter(Boolean).join(" · ") || pick(d, "descricao")}</span>
      </span>
      {d.licenca ? <Tag acc>{d.licenca}</Tag> : <span />}
      <Ar />
    </Link>
  );
}
