import { Link } from "react-router";
import { NewsCard } from "../components/cards";
import { Box, Pic } from "../components/ui";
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
      <span ref={ref} className="stat-n">{v}</span>
      <span className="k light">{label}</span>
    </div>
  );
}

export default function Home() {
  const { t, href, pick } = useLang();
  const g = getGroup();
  const stats = getStats();
  const partners = getPartners();
  const statItems: [number, DictKey][] = [
    [stats.pessoas, "stats.pessoas"],
    [stats.projetos, "stats.projetos"],
    [stats.publicacoes, "stats.publicacoes"],
  ];
  const [p1, ...pRest] = (pick(g, "sobre") || "").split(/\n\s*\n/);
  return (
    <>
      <div className="wrap pt56">
        <section className="box rv home-hero">
          <div className="home-hero-text">
            <span className="k">// {[g.universidade, g.departamento].filter(Boolean).join(" · ")}</span>
            <h1 className="home-h1">{pick(g, "nome")}</h1>
            <p className="home-lead">{pick(g, "tagline")}</p>
            <div className="btns">
              <a className="b1" href="#sobre">{t("home.conheca")} ↓</a>
              <Link className="b2" to={href("/projetos")}>{t("home.verProjetos")} →</Link>
            </div>
          </div>
          <div className="home-hero-photo">
            {g.foto_hero ? <Pic src={g.foto_hero} label={t("home.fotoLab")} ratio="auto" /> : <span className="k m">{t("home.fotoLab")}</span>}
          </div>
        </section>
      </div>

      <div className="wrap">
        <section className="rv stats-band" aria-label={t("stats.pessoas")}>
          <span className="k p">// {t("home.numeros")}</span>
          <div className="stats" data-testid="stats">
            {statItems.map(([v, k]) => <Stat key={k} value={v} label={t(k)} />)}
            <div className="stat">
              <span className="stat-n">{stats.ano ?? "—"}</span>
              <span className="k light">{t("stats.fundacao")}</span>
            </div>
          </div>
        </section>
      </div>

      <div className="wrap mt56">
        <Box title={t("home.sobreTitulo")} link={{ to: href("/pesquisadores"), label: t("home.conhecaEquipe") }} id="sobre" className="rv">
          <div className="about-text">
            <p>{p1}</p>
            {pRest.length > 0 ? pRest.map((x, i) => <p key={i} className="muted">{x}</p>) : g.foto_equipe ? <Pic src={g.foto_equipe} label={t("home.fotoEquipe")} ratio="4 / 3" /> : null}
          </div>
          <div className="cells top lines-cells">
            {getLines().map((l, i) => (
              <Link key={l.id} className="cell" to={`${href("/projetos")}?linha=${l.slug}`}>
                <span className="ar" aria-hidden="true">→</span>
                <span className="k">LP-{pad2(i + 1)}</span>
                <strong className="tt t24">{pick(l, "titulo")}</strong>
                <span className="muted t18">{pick(l, "descricao")}</span>
              </Link>
            ))}
          </div>
        </Box>
      </div>

      <div className="wrap mt56">
        <Box title={t("home.noticias")} label={t("home.noticias")} className="rv">
          <div className="cells news-cells">
            {getNews().slice(0, 3).map((n, i) => <NewsCard key={n.id} n={n} i={i} />)}
          </div>
          <div className="box-note">// {t("home.noticiasExemplo")}</div>
        </Box>
      </div>

      <div className="wrap mt56">
        <Box title={t("home.parceirosTitulo")} label={t("home.parceiros")} side={<span className="k light">{t("home.parceirosNota")}</span>} className="rv">
          <div className="cells partner-cells">
            {partners.map((p) => (
              <a key={p.id} className="cell plogo" href={p.url ?? "#"} aria-label={p.nome}>
                <div className="logo">{p.logo ? <img src={`${import.meta.env.BASE_URL}${p.logo}`} alt="" /> : t("home.logoEmpresa")}</div>
              </a>
            ))}
          </div>
        </Box>
      </div>

      <div className="wrap mt56">
        <Box title={t("nav.contato")} id="contato" className="rv">
          <div className="contact">
            <dl className="contact-list">
              {g.email && (<div><dt className="k m">E-mail</dt><dd><a href={`mailto:${g.email}`}>{g.email}</a></dd></div>)}
              {g.sala && (<div><dt className="k m">{t("home.local")}</dt><dd>{g.sala}</dd></div>)}
              {g.universidade && (<div><dt className="k m">{t("home.universidade")}</dt><dd>{[g.universidade, g.departamento].filter(Boolean).join(" · ")}</dd></div>)}
            </dl>
            <div className="contact-cta">
              <p>{t("home.cta")}</p>
              {g.email && <span className="btns"><a className="b1" href={`mailto:${g.email}`}>{t("home.faleConosco")} →</a></span>}
            </div>
          </div>
        </Box>
      </div>
    </>
  );
}
