import { NotFoundContent } from "../components/NotFoundContent";
import { Shell } from "../components/Shell";
import { translate } from "../i18n";

export const meta = () => [{ title: translate("pt", "notfound.titulo") }];

export default function NotFound() {
  return (
    <Shell>
      <NotFoundContent />
    </Shell>
  );
}
