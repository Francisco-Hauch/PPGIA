import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { ArrowRight } from "../components/Icons";
import { PageHero, Pic, Tag, delay } from "../components/ui";
import { translate, useLang } from "../i18n";
import { datasetAuthors, getDatasets, getGroup, getProjectById } from "../lib/data";
import type { Route } from "./+types/datasets";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "datasets.titulo") }];

export default function Datasets() {
  const { t, href, pick } = useLang();
  const all = getDatasets();
  const g = getGroup();
  return (
    <>
      <PageHero
        crumbs={<Breadcrumb bare items={[{ label: t("datasets.titulo") }]} />}
        title={t("datasets.titulo")}
        intro={t("datasets.intro")}
        count={all.length}
        countLabel={t("search.datasetsN")}
        photoLabel={t("home.fotoLab")}
      />
      <div className="wrap ds-page">
        {all.length === 0 && <p className="note">{t("datasets.vazio")}</p>}
        {all.map((d, i) => {
          const project = getProjectById(d.projeto_id);
          const authors = datasetAuthors(d.id);
          const spec = [d.formato, d.tamanho].filter(Boolean).join(" · ");
          return (
            <section key={d.id} id={d.slug} className={`lift ds-card rv ${delay(i)}`} aria-labelledby={`ds-${d.slug}`}>
              <div className="zoom ds-img"><Pic src={project?.imagem} label={t("project.imagem")} ratio="auto" /></div>
              <div className="ds-body">
                <div className="tags">
                  {d.licenca && <Tag acc>{d.licenca}</Tag>}
                  {spec && <Tag>{spec}</Tag>}
                  {d.exemplo ? <Tag>{t("common.exemplo")}</Tag> : i === 0 && <Tag>{t("datasets.primeiro")}</Tag>}
                </div>
                <h2 id={`ds-${d.slug}`} className="ds-h2">{d.nome}</h2>
                <p className="ds-desc">{pick(d, "descricao")}</p>
                <span className="card-meta">
                  {authors.length > 0 && <>{t("common.autores")} <strong>{authors.map((a) => a.nome).join(", ")}</strong></>}
                  {project && (
                    <>
                      {authors.length > 0 && " · "}
                      {t("datasets.projeto")} <Link to={href(`/projetos/${project.slug}`)}>{pick(project, "titulo")}</Link>
                    </>
                  )}
                </span>
                <div className="row-gap ds-actions">
                  {d.url_download && <a className="btn-f" href={d.url_download}>{t("datasets.baixar")}</a>}
                  {d.url_repo && (
                    <a className="btn-o" href={d.url_repo}>{t("datasets.verRepo")}<span className="ic"><ArrowRight /></span></a>
                  )}
                </div>
              </div>
            </section>
          );
        })}
        <div className="cta-soft">
          <span className="cta-dark-text">
            <strong>{t("datasets.ctaTitulo")}</strong>
            <span className="muted">{t("datasets.ctaTexto")}</span>
          </span>
          {g.email && <a className="btn-o" href={`mailto:${g.email}`}>{t("datasets.comoEnviar")}<span className="ic"><ArrowRight /></span></a>}
        </div>
      </div>
    </>
  );
}
