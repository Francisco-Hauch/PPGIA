import type { Config } from "@react-router/dev/config";
import fs from "node:fs";
import type { DataBundle } from "./src/lib/types";

const basename = process.env.BASE_PATH ?? "/";

/** Every localized URL, derived from the generated data bundle. */
function allPaths(): string[] {
  const db = JSON.parse(fs.readFileSync("src/generated/data.json", "utf8")) as DataBundle;
  const sections = ["", "/pesquisadores", "/projetos", "/publicacoes", "/datasets", "/software", "/busca"];
  const paths = ["/", "/404"];
  for (const lang of ["pt", "en"]) {
    for (const s of sections) paths.push(`/${lang}${s}`);
    for (const p of db.pesquisadores) paths.push(`/${lang}/pesquisadores/${p.slug}`);
    for (const p of db.projetos) paths.push(`/${lang}/projetos/${p.slug}`);
    for (const p of db.publicacoes) paths.push(`/${lang}/publicacoes/${p.slug}`);
  }
  return paths;
}

export default {
  appDirectory: "src",
  ssr: false,
  basename,
  prerender: allPaths,
} satisfies Config;
