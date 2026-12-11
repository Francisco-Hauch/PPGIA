import { Outlet, useParams } from "react-router";
import { Shell } from "../components/Shell";
import { isLang, translate } from "../i18n";
import type { Route } from "./+types/lang-layout";
import NotFound from "./not-found";

/** "/404" (and any "/xx/…") reaches this layout with an invalid lang: it renders the 404 page. */
export const meta = ({ params }: Route.MetaArgs) => (isLang(params.lang) ? [] : [{ title: translate("pt", "notfound.titulo") }]);

export default function LangLayout() {
  const { lang } = useParams();
  if (!isLang(lang)) return <NotFound />;
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}
