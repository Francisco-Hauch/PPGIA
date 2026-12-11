import { Link, useParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { NotFoundContent } from "../components/NotFoundContent";
import { DatasetRow, PubRow, RepoCard } from "../components/cards";
import { Box, Pic, Tag } from "../components/ui";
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
      <div className="wrap pt56">
        <section className="box rv">
          <div className="pj-img"><Pic src={p.imagem} label={t("project.imagem")} ratio="auto" /></div>
          <div className="pj-head">
            <div className="pj-head-text">
              <Breadcrumb bare items={[{ label: t("projects.titulo"), to: "/projetos" }, { label: pick(p, "titulo") }]} />
              <span className="tags">
                {line && <Tag>{pick(line, "titulo")}</Tag>}
                <Tag acc={p.status === "andamento"}>{t(`status.${p.status}`)}</Tag>
              </span>
              <h1 className="pj-h1">{pick(p, "titulo")}</h1>
              <p className="lead">{pick(p, "resumo")}</p>
            </div>
            <span className="btns">
              {repos.length > 0 && <a className="b1" href="#repos">{t("project.codigo")} ↓</a>}
              <Link className="b2" to={href("/publicacoes")}>{t("nav.publicacoes")} →</Link>
            </span>
          </div>
        </section>
      </div>
      <div className="wrap pt48">
        <div className="split split-520r">
          <div className="stack">
            {pick(p, "descricao") && (
              <Box title={t("project.descricao")}>
                <div className="box-p md" dangerouslySetInnerHTML={{ __html: markdown(pick(p, "descricao")) }} />
              </Box>
            )}
            {repos.length > 0 && (
              <Box title={t("project.repos")} label={t("project.reposCurto")} id="repos">
                <div className="cells two">{repos.map((r) => <RepoCard key={r.id} r={r} />)}</div>
              </Box>
            )}
            {pubs.length > 0 && (
              <Box title={t("project.pubs")} label={t("project.pubs")} link={{ to: href("/publicacoes"), label: t("common.todasPubs") }}>
                {pubs.map((pb) => <PubRow key={pb.id} p={pb} />)}
              </Box>
            )}
            {datasets.length > 0 && (
              <Box title={t("project.datasets")} label={t("project.datasets")}>
                {datasets.map((d) => <DatasetRow key={d.id} d={d} />)}
              </Box>
            )}
          </div>
          <aside className="stack">
            {team.length > 0 && (
              <Box title={t("project.equipe")} label={t("project.equipe")}>
                {team.map(({ pessoa, ...r }) => {
                  const link = currentLink(pessoa.id) ?? lastLink(pessoa.id);
                  const role = pick(r, "papel");
                  return (
                    <Link key={pessoa.id} className="row team-row" to={href(`/pesquisadores/${pessoa.slug}`)}>
                      <div className="avatar sm"><Pic src={pessoa.foto} label={t("people.foto")} /></div>
                      <span className="col">
                        <span className="tt b">{pessoa.nome}</span>
                        <span className="k m">{[link && t(`nivel.${link.nivel}`), role].filter(Boolean).join(" · ")}</span>
                      </span>
                      <span className="ar" aria-hidden="true">→</span>
                    </Link>
                  );
                })}
              </Box>
            )}
            <Box title={t("project.ficha")} label={t("project.ficha")}>
              <dl className="facts">
                {facts.map(([k, v]) => (
                  <div key={k} className="fact">
                    <dt className="k m">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Box>
          </aside>
        </div>
      </div>
    </>
  );
}
