import { ArrowDown, ArrowRight } from "../components/Icons";
import { NewsCard } from "../components/cards";
import { BtnO, Pic, SectionHead } from "../components/ui";
import { useCountUp } from "../hooks/useCountUp";
import { isLang, translate, useLang, type DictKey } from "../i18n";
import { getGroup, getLines, getNews, getPartners, getStats } from "../lib/data";
import { pad2 } from "../lib/format";
import type { Route } from "./+types/home";

export const meta = ({ params }: Route.MetaArgs) => {
  // "/404" also matches /:lang + index; keep the 404 title there.
  if (!isLang(params.lang)) return [{ title: translate("pt", "notfound.titulo") }];
  const g = getGroup();
  return [{ title: `${g.sigla} · ${params.lang === "en" ? g.nome_en ?? g.nome_pt : g.nome_pt}` }, { name: "description", content: params.lang === "en" ? g.tagline_en ?? "" : g.tagline_pt ?? "" }];
};

function Stat({ value, label }: { value: number; label: string }) {
  const { ref, value: v } = useCountUp<HTMLSpanElement>(value);
  return (
    <div className="stat">
      <span ref={ref} className="big-num">{v}</span>
      <span className="muted">{label}</span>
    </div>
  );
}

export default function Home() {
  const { t, href, pick } = useLang();
  const g = getGroup();
  const stats = getStats();
  const statItems: [number, DictKey][] = [
    [stats.pessoas, "stats.pessoas"],
    [stats.projetos, "stats.projetos"],
    [stats.publicacoes, "stats.publicacoes"],
  ];
  return (
    <>
      <section className="hero">
        <div className="hero-photo" aria-hidden="true">{t("home.fotoLab")}</div>
        <div className="hero-veil" />
        <div className="wrap hero-in">
          <div className="hero-stack">
            <span className="rv eyebrow">{[g.universidade, g.departamento].filter(Boolean).join(" · ")}</span>
            <h1 className="rv d1 hero-h1">{pick(g, "nome")}</h1>
            <p className="rv d2 hero-p">{pick(g, "tagline")}</p>
            <div className="rv d3 hero-cta">
              <a className="btn-f" href="#sobre">{t("home.conheca")} <ArrowDown /></a>
              <BtnO to={href("/projetos")} className="btn-lg">{t("home.verProjetos")}</BtnO>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="about" aria-labelledby="sobre-h">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-col">
              <span className="eyebrow acc">{t("home.sobre")}</span>
              <h2 id="sobre-h" className="about-h2">{t("home.sobreTitulo")}</h2>
              <p className="about-p">{pick(g, "sobre")}</p>
              <div className="lines">
                {getLines().map((l, i) => (
                  <div key={l.id} className="line-item">
                    <span className="line-n">{pad2(i + 1)}</span>
                    <strong className="line-t">{pick(l, "titulo")}</strong>
                    <span className="line-d">{pick(l, "descricao")}</span>
                  </div>
                ))}
              </div>
              <div className="row-gap">
                <BtnO to={href("/pesquisadores")} className="btn-lg">{t("home.conhecaEquipe")}</BtnO>
              </div>
            </div>
            <div className="about-col">
              <div className="rv team-photo"><Pic src={g.foto_equipe} label={t("home.fotoEquipe")} ratio="4 / 3" /></div>
              <div className="stats" data-testid="stats">
                {statItems.map(([v, k]) => <Stat key={k} value={v} label={t(k)} />)}
                <div className="stat">
                  <span className="big-num">{stats.ano ?? "—"}</span>
                  <span className="muted">{t("stats.fundacao")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band" aria-label={t("home.noticias")}>
        <div className="wrap">
          <SectionHead eyebrow={t("home.noticias")} title={t("home.noticiasTitulo")} />
          <div className="news-grid">
            {getNews().slice(0, 3).map((n, i) => <NewsCard key={n.id} n={n} i={i} />)}
          </div>
          <p className="note">{t("home.noticiasExemplo")}</p>
        </div>
      </section>

      <section className="partners" aria-label={t("home.parceiros")}>
        <div className="wrap">
          <div className="sh">
            <div className="sh-text">
              <span className="eyebrow">{t("home.parceiros")}</span>
              <h2 className="h2">{t("home.parceirosTitulo")}</h2>
            </div>
            <span className="partners-note">{t("home.parceirosNota")}</span>
          </div>
          <div className="partner-grid">
            {getPartners().map((p) => (
              <a key={p.id} className="plogo" href={p.url ?? "#"} aria-label={p.nome}>
                <div className="logo-slot">{p.logo ? <img src={`${import.meta.env.BASE_URL}${p.logo}`} alt="" /> : t("home.logoEmpresa")}</div>
              </a>
            ))}
          </div>
          <div className="cta-dark">
            <span className="cta-dark-text">
              <strong>{t("home.cta")}</strong>
              <span className="cta-dark-sub">{[g.email, g.universidade, g.sala].filter(Boolean).join(" · ")}</span>
            </span>
            {g.email && (
              <a className="chip-w" href={`mailto:${g.email}`}>{t("home.faleConosco")} <ArrowRight /></a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
