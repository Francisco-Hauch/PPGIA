import { Fragment } from "react";
import { Link, useParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { CiteButtons } from "../components/CiteBox";
import { NotFoundContent } from "../components/NotFoundContent";
import { ProjectCard } from "../components/cards";
import { BtnO, SectionHead, Tag } from "../components/ui";
import { ArrowRight } from "../components/Icons";
import { isLang, pick, useLang } from "../i18n";
import { toBibtex } from "../lib/bibtex";
import { getProjectById, getPublication, pubMembers } from "../lib/data";
import type { Publicacao } from "../lib/types";
import type { Route } from "./+types/publication";

const authorsOf = (p: Publicacao) => p.autores.split(/,\s*/).filter(Boolean);

/** Highwire Press tags read by Google Scholar; only fields that exist are emitted. */
function scholarMeta(p: Publicacao) {
  const tags: { name: string; content: string }[] = [{ name: "citation_title", content: p.titulo }];
  for (const a of authorsOf(p)) tags.push({ name: "citation_author", content: a });
  tags.push({ name: "citation_publication_date", content: String(p.ano) });
  if (p.veiculo) {
    if (p.tipo === "periodico") tags.push({ name: "citation_journal_title", content: p.veiculo });
    else if (p.tipo === "conferencia") tags.push({ name: "citation_conference_title", content: p.veiculo });
    else if (p.tipo === "tese" || p.tipo === "dissertacao") tags.push({ name: "citation_dissertation_institution", content: p.veiculo });
  }
  if (p.doi) tags.push({ name: "citation_doi", content: p.doi });
  if (p.url_pdf) tags.push({ name: "citation_pdf_url", content: p.url_pdf });
  return tags;
}

export const meta = ({ params }: Route.MetaArgs) => {
  const p = getPublication(params.slug);
  if (!p) return [{ title: "404" }];
  const resumo = pick(p, "resumo", isLang(params.lang) ? params.lang : "pt");
  return [{ title: p.titulo }, ...(resumo ? [{ name: "description", content: resumo }] : []), ...scholarMeta(p)];
};

export default function PublicationPage() {
  const { slug } = useParams();
  const { t, href, pick } = useLang();
  const p = slug ? getPublication(slug) : undefined;
  if (!p) return <NotFoundContent />;

  const members = pubMembers(p.id);
  const project = getProjectById(p.projeto_id);
  const facts: [string, string][] = [
    ...(p.veiculo ? [[t("pub.veiculo"), p.veiculo] as [string, string]] : []),
    [t("pub.ano"), String(p.ano)],
    [t("pub.tipo"), t(`tipo.${p.tipo}`)],
    ...(p.doi ? [["DOI", p.doi] as [string, string]] : []),
  ];
  const ext = (url: string, label: string) => (
    <a className="btn-o" href={url}>{label}<span className="ic"><ArrowRight /></span></a>
  );

  return (
    <>
      <div className="wrap pub-head">
        <Breadcrumb bare items={[{ label: t("pubs.titulo"), to: "/publicacoes" }, { label: p.titulo }]} />
        <Tag acc>{t(`tipo.${p.tipo}`)}</Tag>
        <h1 className="rv pub-h1">{p.titulo}</h1>
        <span className="pub-authors">
          {authorsOf(p).map((a, i) => {
            const m = members.find((x) => x.nome === a);
            return (
              <Fragment key={i}>
                {i > 0 && ", "}
                {m ? <Link className="mem" to={href(`/pesquisadores/${m.slug}`)}>{a}</Link> : <span className="muted">{a}</span>}
              </Fragment>
            );
          })}
        </span>
        <dl className="pub-facts">
          {facts.map(([k, v]) => (
            <div key={k} className="pub-fact">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="row-gap">
          {p.url_pdf && ext(p.url_pdf, "PDF")}
          {p.doi && ext(`https://doi.org/${p.doi}`, "DOI")}
          {p.url_codigo && ext(p.url_codigo, t("common.codigo"))}
          <a className="btn-f" href="#bibtex">{t("pub.citarBib")}</a>
        </div>
      </div>
      <section className="pub-body">
        <div className="wrap">
          <div className="detail-row">
            <div className="detail-main">
              {pick(p, "resumo") && (
                <section aria-labelledby="abs">
                  <SectionHead eyebrow={t("pub.resumo")} title={t("pub.abstract")} id="abs" />
                  <p className="prose">{pick(p, "resumo")}</p>
                </section>
              )}
              <section id="bibtex" aria-labelledby="bib-h">
                <div className="sh">
                  <div className="sh-text">
                    <span className="eyebrow">{t("pub.comoCitar")}</span>
                    <h2 id="bib-h" className="h2">{t("pub.bibtex")}</h2>
                  </div>
                  <CiteButtons p={p} copyLabel={t("common.copiar")} />
                </div>
                <pre className="bib">{toBibtex(p)}</pre>
              </section>
            </div>
            <aside className="detail-aside pub-aside">
              {project && (
                <>
                  <span className="eyebrow">{t("pub.projetoRel")}</span>
                  <ProjectCard p={project} />
                </>
              )}
              <p className="note-sm">{t("pub.scholarNota")}</p>
              <BtnO to={href("/publicacoes")}>{t("common.todasPubs")}</BtnO>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
