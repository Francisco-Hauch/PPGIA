import { Breadcrumb } from "../components/Breadcrumb";
import { ProjectCard } from "../components/cards";
import { Box, PageHero } from "../components/ui";
import { useUrlParams } from "../hooks/useUrlParams";
import { translate, useLang } from "../i18n";
import { getLines, getProjects } from "../lib/data";
import { pad2 } from "../lib/format";
import type { Status } from "../lib/types";
import type { Route } from "./+types/projects";

export const meta = ({ params }: Route.MetaArgs) => [{ title: translate(params.lang === "en" ? "en" : "pt", "projects.titulo") }];

const STATUSES: Status[] = ["andamento", "concluido"];

export default function Projects() {
  const { t, pick } = useLang();
  const { get, set } = useUrlParams();
  const lines = getLines();
  const linha = get("linha");
  const status = get("status");
  const lineId = lines.find((l) => l.slug === linha)?.id;
  const all = getProjects();
  const shown = all.filter((p) => (!linha || p.linha_id === lineId) && (!status || p.status === status));
  const count = (f: (p: (typeof all)[number]) => boolean) => pad2(all.filter(f).length);

  const pill = (key: "linha" | "status", value: string, label: string, current: string, n: string) => (
    <button key={value || "all"} type="button" className={`pl${current === value ? " on" : ""}`} aria-pressed={current === value} onClick={() => set(key, value)}>
      {label}<span className="n">{n}</span>
    </button>
  );

  return (
    <>
      <PageHero crumbs={<Breadcrumb bare items={[{ label: t("projects.titulo") }]} />} title={t("projects.titulo")} intro={t("projects.intro")} count={all.length} countLabel={t("stats.projetos")} />
      <div className="wrap pt40 frow between">
        <div className="frow">
          <span className="k m">// {t("projects.linha")}</span>
          <div role="group" aria-label={t("projects.linha")} className="pills">
            {pill("linha", "", t("projects.todas"), linha, pad2(all.length))}
            {lines.map((l) => pill("linha", l.slug, pick(l, "titulo"), linha, count((p) => p.linha_id === l.id)))}
          </div>
        </div>
        <div className="frow">
          <span className="k m">// {t("projects.situacao")}</span>
          <div role="group" aria-label={t("projects.situacao")} className="pills">
            {pill("status", "", t("projects.todas"), status, pad2(all.length))}
            {STATUSES.map((s) => pill("status", s, t(`status.${s}`), status, count((p) => p.status === s)))}
          </div>
        </div>
      </div>
      <div className="wrap mt48">
        <Box title={t("common.todosProjetos")} side={<span className="k light" aria-live="polite">{pad2(shown.length)} {shown.length === 1 ? t("projects.um") : t("stats.projetos")}</span>}>
          {shown.length === 0 ? (
            <p className="box-p muted">{t("projects.vazio")}</p>
          ) : (
            <div className="cells fill wide">
              {shown.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
            </div>
          )}
        </Box>
      </div>
    </>
  );
}
