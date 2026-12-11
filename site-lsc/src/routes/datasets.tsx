import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { Box, PageHero, Pic, Tag } from "../components/ui";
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
      <PageHero crumbs={<Breadcrumb bare items={[{ label: t("datasets.titulo") }]} />} title={t("datasets.titulo")} intro={t("datasets.intro")} count={all.length} countLabel={t("search.datasetsN")} />
      {all.length === 0 && (
        <div className="wrap mt48">
          <Box title={t("datasets.titulo")} label={t("datasets.titulo")}>
            <div className="box-note">// {t("datasets.vazio")}</div>
          </Box>
        </div>
      )}
      {all.map((d, i) => {
        const project = getProjectById(d.projeto_id);
        const authors = datasetAuthors(d.id);
        const spec = [d.formato, d.tamanho].filter(Boolean).join(" · ");
        return (
          <div key={d.id} className="wrap mt48">
            <Box title={d.nome} id={d.slug} className="rv anchor">
              <div className="ds-grid">
                <div className="img ds-img"><div><Pic src={project?.imagem} label={t("project.imagem")} ratio="auto" /></div></div>
                <div className="ds-body">
                  <span className="tags">
                    {d.licenca && <Tag acc>{d.licenca}</Tag>}
                    {spec && <Tag>{spec}</Tag>}
                    {d.exemplo ? <Tag>{t("common.exemplo")}</Tag> : i === 0 && <Tag>{t("datasets.primeiro")}</Tag>}
                  </span>
                  <p className="t21">{pick(d, "descricao")}</p>
                  <span className="k m">
                    {authors.length > 0 && <>{t("common.autores").replace(":", "")} · <span className="ink">{authors.map((a) => a.nome).join(", ")}</span></>}
                    {project && <>{authors.length > 0 && " · "}{t("datasets.projeto").replace(":", "")} · <Link to={href(`/projetos/${project.slug}`)}>{pick(project, "titulo")}</Link></>}
                  </span>
                  <span className="btns">
                    {d.url_download && <a className="b1" href={d.url_download}>{t("datasets.baixar")} ↓</a>}
                    {d.url_repo && <a className="b2" href={d.url_repo}>{t("datasets.verRepo")} →</a>}
                  </span>
                </div>
              </div>
            </Box>
          </div>
        );
      })}
      <div className="wrap mt48">
        <section className="box cta-box">
          <span className="col">
            <strong className="t28">{t("datasets.ctaTitulo")}</strong>
            <span className="muted t18">{t("datasets.ctaTexto")}</span>
          </span>
          {g.email && <a className="b2" href={`mailto:${g.email}`}>{t("datasets.comoEnviar")} →</a>}
        </section>
      </div>
    </>
  );
}
