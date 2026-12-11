import { useParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { NotFoundContent } from "../components/NotFoundContent";
import { ProjectCard, PubRow } from "../components/cards";
import { ExtBtnO, Pic, SectionHead, Tag } from "../components/ui";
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
      <div className="wrap detail">
        <div className="detail-row">
          <aside className="detail-aside">
            <div className="prof-photo"><Pic src={p.foto} label={p.nome} /></div>
            <div className="prof-id">
              {last && (
                <Tag acc={!!now}>
                  {now ? `${t(`nivel.${now.nivel}`)}${now.ano_entrada != null ? ` · ${t("person.desde")} ${now.ano_entrada}` : ""}` : `${t("person.egresso")} · ${t(`nivel.${last.nivel}`)} ${last.ano_saida}`}
                </Tag>
              )}
              <h1 className="rv prof-h1">{p.nome}</h1>
              <span className="muted">
                {line && <>{t("person.linha")} {pick(line, "titulo")}</>}
                {line && p.email && " · "}
                {p.email && <a href={`mailto:${p.email}`}>{p.email}</a>}
              </span>
            </div>
            <div className="prof-links">
              {links.filter(([url]) => url).map(([url, label]) => <ExtBtnO key={label} href={url!}>{label}</ExtBtnO>)}
            </div>
          </aside>
          <div className="detail-main">
            {pick(p, "bio") && (
              <section aria-labelledby="bio">
                <SectionHead eyebrow={t("person.sobre")} title={t("person.bio")} id="bio" />
                <p className="prose">{pick(p, "bio")}</p>
              </section>
            )}
            {traj.length > 0 && (
              <section aria-label={t("person.trajetoria")}>
                <SectionHead eyebrow={t("person.trajetoria")} title={traj.map((v) => t(`nivel.${v.nivel}`)).join(" → ")} />
                <ol className="timeline">
                  {traj.map((v, i) => {
                    const open = v.ano_saida == null;
                    return (
                      <li key={v.id} className="tl-item">
                        <div className="tl-rail">
                          <span className={`tl-dot${open ? " now" : ""}`} />
                          {i < traj.length - 1 && <span className="tl-line" />}
                        </div>
                        <div className="tl-body">
                          <span className="tl-head">
                            <strong>{t(`nivel.${v.nivel}`)}</strong>
                            <span className="tl-years">{periodo(v, t, " – ")}</span>
                            {open && <Tag acc>{t("person.atual")}</Tag>}
                          </span>
                          {pick(v, "descricao") && <span className="muted">{pick(v, "descricao")}</span>}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}
            {projects.length > 0 && (
              <section aria-label={`${t("person.projetosDe")} ${first}`}>
                <SectionHead eyebrow={t("nav.projetos")} title={`${t("person.projetosDe")} ${first}`} to={href("/projetos")} linkLabel={t("common.todosProjetos")} />
                <div className="grid-cards">
                  {projects.map((pr, i) => <ProjectCard key={pr.id} p={pr} i={i} />)}
                </div>
              </section>
            )}
            {pubs.length > 0 && (
              <section aria-label={`${t("person.pubsDe")} ${first}`}>
                <SectionHead eyebrow={t("nav.publicacoes")} title={`${t("person.pubsDe")} ${first}`} to={href("/publicacoes")} linkLabel={t("common.todasPubs")} />
                {pubs.map((pb, i) => <PubRow key={pb.id} p={pb} i={i} />)}
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
