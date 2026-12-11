import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { ArrowRight, CodeIcon } from "../components/Icons";
import { PageHero, Tag, delay } from "../components/ui";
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
    <button key={value || "all"} type="button" className={`pill${tipo === value ? " on" : ""}`} aria-pressed={tipo === value} onClick={() => set("tipo", value)}>
      {label}<span className="n">{pad2(n)}</span>
    </button>
  );
  return (
    <>
      <PageHero
        crumbs={<Breadcrumb bare items={[{ label: t("software.titulo") }]} />}
        title={t("software.titulo")}
        intro={t("software.intro")}
        count={all.length}
        countLabel={t("software.repositorios")}
        photoLabel={t("home.fotoLab")}
      />
      <div className="wrap filters">
        <div className="filter-bar">
          <div role="group" aria-label={t("pubs.tipo")} className="filter-row">
            <span className="eyebrow">{t("pubs.tipo")}</span>
            {pill("", t("repoTipo.todos"), all.length)}
            {TIPOS.map((tp) => pill(tp, t(`repoTipo.${tp}`), all.filter((r) => r.tipo === tp).length))}
          </div>
          {g.github_url && (
            <a className="btn-o" href={g.github_url}>{t("software.org")}<span className="ic"><ArrowRight /></span></a>
          )}
        </div>
      </div>
      <div className="wrap listing">
        <div className="grid-cards wide">
          {shown.map((r, i) => {
            const project = getProjectById(r.projeto_id);
            return (
              <article key={r.id} className={`lift sw-card rv ${delay(i)}`}>
                <span className="sw-top">
                  <span className="repo-ic sw-ic"><CodeIcon size={24} /></span>
                  <Tag acc={r.tipo === "ferramenta"}>{t(`repoTipo.${r.tipo}`)}</Tag>
                </span>
                <h3 className="sw-name">{r.nome}</h3>
                <span className="sw-desc">{pick(r, "descricao")}</span>
                <span className="card-meta">
                  {project ? <>{t("datasets.projeto")} <Link to={href(`/projetos/${project.slug}`)}>{pick(project, "titulo")}</Link></> : t("software.semProjeto")}
                </span>
                <span className="tags">
                  {r.linguagem && <Tag>{r.linguagem}</Tag>}
                  {r.licenca && <Tag>{r.licenca}</Tag>}
                </span>
                <span className="row-gap sw-actions">
                  <a className="btn-o" href={r.url}>{t("software.abrir")}<span className="ic"><ArrowRight /></span></a>
                  {r.docs_url && <a className="mini" href={r.docs_url}>{t("software.docs")}</a>}
                </span>
              </article>
            );
          })}
        </div>
        <div className="cta-soft">
          <span className="cta-dark-text">
            <strong>{t("software.ctaTitulo")}</strong>
            <span className="muted">{t("software.ctaTexto")}</span>
          </span>
        </div>
      </div>
    </>
  );
}
