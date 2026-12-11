import { useSearchParams } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { ProjectCard } from "../components/cards";
import { PageHero } from "../components/ui";
import { translate, useLang } from "../i18n";
import { getLines, getProjects } from "../lib/data";
import { pad2 } from "../lib/format";
import type { Status } from "../lib/types";
import type { Route } from "./+types/projects";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "projects.titulo") }];

const STATUSES: Status[] = ["andamento", "concluido"];

export default function Projects() {
  const { t, pick } = useLang();
  const [params, setParams] = useSearchParams();
  const lines = getLines();
  const linha = params.get("linha") ?? "";
  const status = params.get("status") ?? "";
  const lineId = lines.find((l) => l.slug === linha)?.id;
  const all = getProjects();
  const shown = all.filter((p) => (!linha || p.linha_id === lineId) && (!status || p.status === status));

  const set = (key: "linha" | "status", value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const pill = (key: "linha" | "status", value: string, label: string, current: string) => (
    <button key={value || "all"} type="button" className={`pill${current === value ? " on" : ""}`} aria-pressed={current === value} onClick={() => set(key, value)}>
      {label}
    </button>
  );

  return (
    <>
      <PageHero
        crumbs={<Breadcrumb bare items={[{ label: t("projects.titulo") }]} />}
        title={t("projects.titulo")}
        intro={t("projects.intro")}
        count={all.length}
        countLabel={t("stats.projetos")}
        photoLabel={t("home.fotoLab")}
      />
      <div className="wrap filters">
        <div className="filter-bar">
          <div role="group" aria-label={t("projects.linha")} className="filter-row">
            <span className="eyebrow">{t("projects.linha")}</span>
            {pill("linha", "", t("projects.todas"), linha)}
            {lines.map((l) => pill("linha", l.slug, pick(l, "titulo"), linha))}
          </div>
          <div role="group" aria-label={t("projects.situacao")} className="filter-row">
            <span className="eyebrow">{t("projects.situacao")}</span>
            {pill("status", "", t("projects.todas"), status)}
            {STATUSES.map((s) => pill("status", s, t(`status.${s}`), status))}
          </div>
        </div>
        <p className="result-count" aria-live="polite">
          {pad2(shown.length)} {shown.length === 1 ? t("projects.um") : t("stats.projetos")}
        </p>
      </div>
      <div className="wrap listing">
        {shown.length === 0 ? (
          <p className="empty">{t("projects.vazio")}</p>
        ) : (
          <div className="grid-cards wide">
            {shown.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
          </div>
        )}
      </div>
    </>
  );
}
