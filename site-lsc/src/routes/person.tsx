import { useParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { NotFoundContent } from "../components/NotFoundContent";
import { ProjectCard, PubRow } from "../components/cards";
import { Box, Pic, Tag } from "../components/ui";
import { useLang } from "../i18n";
import { getLine, getPerson, personProjects, personPubs } from "../lib/data";
import { currentLink, lastLink, periodo, trajectory } from "../lib/people";
import type { Route } from "./+types/person";

export const meta = ({ params }: Route.MetaArgs) => {
  const p = getPerson(params.slug);
  return [{ title: p ? p.nome : "404" }];
};

export default function Person() {
  const { slug } = useParams();
  const { t, href, pick } = useLang();
  const p = slug ? getPerson(slug) : undefined;
  if (!p) return <NotFoundContent />;

  const now = currentLink(p.id);
  const last = lastLink(p.id);
  const line = getLine(p.linha_id);
  const traj = trajectory(p.id);
  const projects = personProjects(p.id);
  const pubs = personPubs(p.id);
  const first = p.nome.split(" ")[0];
  const links: [string | null, string][] = [[p.lattes, "Lattes"], [p.orcid, "ORCID"], [p.github, "GitHub"], [p.scholar, "Google Scholar"]];

  return (
    <>
      <Breadcrumb items={[{ label: t("people.titulo"), to: "/pesquisadores" }, { label: p.nome }]} />
      <div className="wrap pt24">
        <div className="split split-460">
          <aside className="box sticky">
            <div className="bb"><Pic src={p.foto} label={p.nome} /></div>
            <div className="prof-id bb">
              {last && (
                <span className="self-start">
                  <Tag acc={!!now}>
                    {now ? `${t(`nivel.${now.nivel}`)}${now.ano_entrada != null ? ` · ${t("person.desde")} ${now.ano_entrada}` : ""}` : `${t("person.egresso")} · ${t(`nivel.${last.nivel}`)} ${last.ano_saida}`}
                  </Tag>
                </span>
              )}
              <h1 className="rv prof-h1">{p.nome}</h1>
              {line && <span className="k m">{t("person.linha")} {pick(line, "titulo")}</span>}
              {p.email && <a href={`mailto:${p.email}`} className="t18">{p.email}</a>}
            </div>
            {links.filter(([url]) => url).map(([url, label]) => (
              <a key={label} className="row link-row" href={url!} target="_blank" rel="noreferrer">
                <span className="tt k ink">{label}</span>
                <span className="ar" aria-hidden="true">→</span>
              </a>
            ))}
          </aside>
          <div className="stack">
            {pick(p, "bio") && (
              <Box title={t("person.bio")}>
                <p className="box-p">{pick(p, "bio")}</p>
              </Box>
            )}
            {traj.length > 0 && (
              <Box title={t("person.trajetoria")} label={t("person.trajetoria")}>
                <ol className="traj">
                  {traj.map((v) => {
                    const open = v.ano_saida == null;
                    return (
                      <li key={v.id} className={`row traj-row${open ? " now" : ""}`}>
                        <strong className="t20">{t(`nivel.${v.nivel}`)}</strong>
                        <span className={`k ${open ? "" : "m"}`}>
                          <span>{periodo(v, t, " – ")}</span>
                          {open && <> · {t("person.atual")}</>}
                        </span>
                        <span className="muted t18">{pick(v, "descricao")}</span>
                      </li>
                    );
                  })}
                </ol>
              </Box>
            )}
            {projects.length > 0 && (
              <Box title={`${t("person.projetosDe")} ${first}`} link={{ to: href("/projetos"), label: t("common.todosProjetos") }}>
                <div className="cells two">
                  {projects.map((pr, i) => <ProjectCard key={pr.id} p={pr} i={i} />)}
                </div>
              </Box>
            )}
            {pubs.length > 0 && (
              <Box title={`${t("person.pubsDe")} ${first}`} link={{ to: href("/publicacoes"), label: t("common.todasPubs") }}>
                {pubs.map((pb) => <PubRow key={pb.id} p={pb} />)}
              </Box>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
