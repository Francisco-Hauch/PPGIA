import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { CodeIcon } from "../components/Icons";
import { Box, PageHero, Tag } from "../components/ui";
import { useUrlParams } from "../hooks/useUrlParams";
import { translate, useLang } from "../i18n";
import { getGroup, getProjectById, getRepos } from "../lib/data";
import { pad2 } from "../lib/format";
import type { TipoRepo } from "../lib/types";
import type { Route } from "./+types/software";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "software.titulo") }];

const TIPOS: TipoRepo[] = ["ferramenta", "guia", "codigo_artigo"];

export default function Software() {
  const { t, href, pick } = useLang();
  const { get, set } = useUrlParams();
  const tipo = get("tipo");
  const all = getRepos();
  const shown = tipo ? all.filter((r) => r.tipo === tipo) : all;
  const g = getGroup();
  const pill = (value: string, label: string, n: number) => (
    <button key={value || "all"} type="button" className={`pl${tipo === value ? " on" : ""}`} aria-pressed={tipo === value} onClick={() => set("tipo", value)}>
      {label}<span className="n">{pad2(n)}</span>
    </button>
  );
  return (
    <>
      <PageHero crumbs={<Breadcrumb bare items={[{ label: t("software.titulo") }]} />} title={t("software.titulo")} intro={t("software.intro")} count={all.length} countLabel={t("software.repositorios")} />
      <div className="wrap pt40 frow between">
        <div className="frow">
          <span className="k m">// {t("pubs.tipo")}</span>
          <div role="group" aria-label={t("pubs.tipo")} className="pills">
            {pill("", t("repoTipo.todos"), all.length)}
            {TIPOS.map((tp) => pill(tp, t(`repoTipo.${tp}`), all.filter((r) => r.tipo === tp).length))}
          </div>
        </div>
        {g.github_url && <a className="b2" href={g.github_url}>{t("software.org")} →</a>}
      </div>
      <div className="wrap mt48">
        <Box title={t("software.titulo")} side={<span className="k light">{pad2(shown.length)} {t("software.repositorios")}</span>}>
          <div className="cells fill wide">
            {shown.map((r) => {
              const project = getProjectById(r.projeto_id);
              return (
                <article key={r.id} className="cell sw-cell">
                  <span className="sw-top">
                    <span className="ic-sq lg"><CodeIcon size={24} /></span>
                    <Tag acc={r.tipo === "ferramenta"}>{t(`repoTipo.${r.tipo}`)}</Tag>
                  </span>
                  <h3 className="sw-name">{r.nome}</h3>
                  <span className="muted t18">{pick(r, "descricao")}</span>
                  <span className="k m">
                    {project ? <>{t("datasets.projeto").replace(":", "")} · <Link to={href(`/projetos/${project.slug}`)}>{pick(project, "titulo")}</Link></> : t("software.semProjeto")}
                  </span>
                  <span className="tags">
                    {r.linguagem && <Tag>{r.linguagem}</Tag>}
                    {r.licenca && <Tag>{r.licenca}</Tag>}
                  </span>
                  <span className="btns mt-auto">
                    <a className="b2" href={r.url}>{t("software.abrir")} →</a>
                    {r.docs_url && <a className="mb" href={r.docs_url}>{t("software.docs")}</a>}
                  </span>
                </article>
              );
            })}
          </div>
        </Box>
      </div>
      <div className="wrap mt48">
        <section className="box cta-box">
          <span className="col">
            <strong className="t28">{t("software.ctaTitulo")}</strong>
            <span className="muted t18">{t("software.ctaTexto")}</span>
          </span>
        </section>
      </div>
    </>
  );
}
