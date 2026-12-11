import { Fragment } from "react";
import { Link, useParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { CiteButtons } from "../components/CiteBox";
import { NotFoundContent } from "../components/NotFoundContent";
import { ProjectCard } from "../components/cards";
import { Box, Tag } from "../components/ui";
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
  const buttons: [string, string][] = [
    ...(p.url_pdf ? [[p.url_pdf, "PDF"] as [string, string]] : []),
    ...(p.doi ? [[`https://doi.org/${p.doi}`, "DOI"] as [string, string]] : []),
    ...(p.url_codigo ? [[p.url_codigo, t("common.codigo")] as [string, string]] : []),
  ];

  return (
    <>
      <div className="wrap pt56">
        <section className="box rv">
          <div className="pub-head">
            <Breadcrumb bare items={[{ label: t("pubs.titulo"), to: "/publicacoes" }, { label: p.titulo }]} />
            <span className="self-start"><Tag acc>{t(`tipo.${p.tipo}`)}</Tag></span>
            <h1 className="pub-h1">{p.titulo}</h1>
            <span className="t22">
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
            <span className="btns">
              {buttons.map(([url, label], i) => (
                <a key={label} className={i === 0 ? "b1" : "b2"} href={url}>{label} →</a>
              ))}
              <a className={buttons.length ? "b2" : "b1"} href="#bibtex">{t("pub.citarBib")}</a>
            </span>
          </div>
          <dl className="pub-facts">
            {facts.map(([k, v]) => (
              <div key={k} className="pub-fact">
                <dt className="k m">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <div className="wrap pt40">
        <div className="split split-560r">
          <div className="stack">
            {pick(p, "resumo") && (
              <Box title={t("pub.abstract")}>
                <p className="box-p">{pick(p, "resumo")}</p>
              </Box>
            )}
            <Box title={t("pub.comoCitar")} id="bibtex" side={<span className="on-dark"><CiteButtons p={p} copyLabel={t("common.copiar")} /></span>}>
              <pre className="bib">{toBibtex(p)}</pre>
            </Box>
          </div>
          <aside className="stack-sm">
            {project && (
              <Box title={t("pub.projetoRel")}>
                <div className="cells one"><ProjectCard p={project} /></div>
              </Box>
            )}
            <p className="k m nocase">{t("pub.scholarNota")}</p>
          </aside>
        </div>
      </div>
    </>
  );
}
