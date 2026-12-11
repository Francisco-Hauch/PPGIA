import { useLang } from "../i18n";
import { getGroup } from "../lib/data";

export function Footer() {
  const { t, pick } = useLang();
  const g = getGroup();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="f-row">
          <span>{g.sigla} · {pick(g, "nome")}</span>
          <span>{[g.universidade, g.departamento].filter(Boolean).join(" · ")}</span>
          {g.email && <a href={`mailto:${g.email}`}>{g.email}</a>}
          {g.github_url && <a href={g.github_url}>GitHub</a>}
        </div>
        <span>// {t("footer.atualizado")} {pick(g, "atualizado")}</span>
      </div>
    </footer>
  );
}
