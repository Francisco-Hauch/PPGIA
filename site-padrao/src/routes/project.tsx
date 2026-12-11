import { Link, useParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { ArrowRight } from "../components/Icons";
import { NotFoundContent } from "../components/NotFoundContent";
import { DatasetRow, PubRow, RepoCard } from "../components/cards";
import { Pic, SectionHead } from "../components/ui";
import { isLang, pick, useLang } from "../i18n";
import { getLine, getProject, projectDatasets, projectPubs, projectRepos, projectTeam } from "../lib/data";
import { pad2 } from "../lib/format";
import { markdown } from "../lib/markdown";
import { currentLink, lastLink } from "../lib/people";
import type { Route } from "./+types/project";

export const meta = ({ params }: Route.MetaArgs) => {
  const p = getProject(params.slug);
  if (!p) return [{ title: "404" }];
  const lang = isLang(params.lang) ? params.lang : "pt";
  return [{ title: pick(p, "titulo", lang) }, { name: "description", content: pick(p, "resumo", lang) }];
};

export default function Project() {
  const { slug } = useParams();
  const { t, href, pick } = useLang();
  const p = slug ? getProject(slug) : undefined;
  if (!p) return <NotFoundContent />;

  const line = getLine(p.linha_id);
  const repos = projectRepos(p.id);
  const pubs = projectPubs(p.id);
  const datasets = projectDatasets(p.id);
  const team = projectTeam(p.id);
  const facts: [string, string][] = [
    ...(line ? [[t("projects.linha"), pick(line, "titulo")] as [string, string]] : []),
    [t("projects.situacao"), t(`status.${p.status}`)],
    ...(p.ano_inicio ? [[t("project.inicio"), String(p.ano_inicio)] as [string, string]] : []),
    [t("project.publicacoes"), pad2(pubs.length)],
    [t("nav.datasets"), pad2(datasets.length)],
  ];

  return (
    <>
      <section className="pj-hero">
        <div className="pj-hero-img"><Pic src={p.imagem} label={t("project.imagem")} ratio="auto" /></div>
        <div className="pj-hero-veil" />
        <div className="wrap pj-hero-in">
          <div className="pj-hero-text">
            <Breadcrumb bare items={[{ label: t("projects.titulo"), to: "/projetos" }, { label: pick(p, "titulo") }]} />
            <div className="tags">
              {line && <span className="tag tag-ghost">{pick(line, "titulo")}</span>}
              <span className={`tag${p.status === "andamento" ? " tag-solid" : " tag-ghost"}`}>{t(`status.${p.status}`)}</span>
            </div>
            <h1 className="rv pj-h1">{pick(p, "titulo")}</h1>
            <p className="rv d1 pj-lead">{pick(p, "resumo")}</p>
          </div>
        </div>
      </section>
      <div className="wrap detail pj-body">
        <div className="detail-row">
          <div className="detail-main">
            {pick(p, "descricao") && (
              <section aria-labelledby="pj-desc">
                <SectionHead eyebrow={t("project.sobre")} title={t("project.descricao")} id="pj-desc" />
                <div className="prose md" dangerouslySetInnerHTML={{ __html: markdown(pick(p, "descricao")) }} />
              </section>
            )}
            {repos.length > 0 && (
              <section aria-label={t("project.reposCurto")}>
                <SectionHead eyebrow={t("project.codigo")} title={t("project.repos")} />
                <div className="repo-grid">{repos.map((r) => <RepoCard key={r.id} r={r} />)}</div>
              </section>
            )}
            {pubs.length > 0 && (
              <section aria-label={t("project.pubs")}>
                <SectionHead eyebrow={t("nav.publicacoes")} title={t("project.pubs")} to={href("/publicacoes")} linkLabel={t("common.todasPubs")} />
                {pubs.map((pb, i) => <PubRow key={pb.id} p={pb} i={i} />)}
              </section>
            )}
            {datasets.length > 0 && (
              <section aria-label={t("project.datasets")}>
                <SectionHead eyebrow={t("project.dados")} title={t("project.datasets")} />
                <div className="ds-list">{datasets.map((d) => <DatasetRow key={d.id} d={d} />)}</div>
              </section>
            )}
          </div>
          <aside className="detail-aside pj-aside">
            {team.length > 0 && (
              <section aria-label={t("project.equipe")} className="pj-team">
                <span className="eyebrow">{t("project.equipe")}</span>
                {team.map(({ pessoa, ...r }) => {
                  const link = currentLink(pessoa.id) ?? lastLink(pessoa.id);
                  const role = pick(r, "papel");
                  return (
                    <Link key={pessoa.id} className="rowl team-row" to={href(`/pesquisadores/${pessoa.slug}`)}>
                      <div className="team-pic"><Pic src={pessoa.foto} label={t("people.foto")} /></div>
                      <span className="team-text">
                        <span className="tt">{pessoa.nome}</span>
                        <span className="person-role">{[link && t(`nivel.${link.nivel}`), role].filter(Boolean).join(" · ")}</span>
                      </span>
                      <span className="go"><ArrowRight /></span>
                    </Link>
                  );
                })}
              </section>
            )}
            <section aria-label={t("project.ficha")}>
              <span className="eyebrow">{t("project.ficha")}</span>
              <dl className="facts">
                {facts.map(([k, v]) => (
                  <div key={k} className="fact">
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
