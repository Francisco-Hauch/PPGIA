import { useLang } from "../i18n";
import { getGroup } from "../lib/data";

export function Footer() {
  const { t, pick } = useLang();
  const g = getGroup();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="f-left">
          <span className="f-title">{g.sigla} · {pick(g, "nome")}</span>
          <span className="f-sub">{[g.universidade, g.departamento, g.email].filter(Boolean).join(" · ")}</span>
        </div>
        <div className="f-right">
          <span>{t("footer.atualizado")} {pick(g, "atualizado")}</span>
          {g.github_url && <a href={g.github_url}>GitHub</a>}
        </div>
      </div>
    </footer>
  );
}
