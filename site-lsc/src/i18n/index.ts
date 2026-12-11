import { useParams } from "react-router";
import { en } from "./en";
import { pt, type DictKey } from "./pt";
import type { Lang } from "../lib/types";

export type { DictKey };
const DICTS: Record<Lang, Record<DictKey, string>> = { pt, en };
export const LANGS: Lang[] = ["pt", "en"];

export const isLang = (x: unknown): x is Lang => x === "pt" || x === "en";

/** Reads `${field}_${lang}`; falls back to `${field}_pt` when the English value is empty. */
export function pick(row: object, field: string, lang: Lang): string {
  const r = row as Record<string, unknown>;
  const v = r[`${field}_${lang}`];
  if (typeof v === "string" && v) return v;
  const fb = r[`${field}_pt`];
  return typeof fb === "string" ? fb : "";
}

/** "/projetos" → "/en/projetos"; "/" → "/en". Paths are router paths (basename is added by <Link>). */
export const localePath = (lang: Lang, path: string) => `/${lang}${path === "/" ? "" : path}`;

export const swapLang = (pathname: string, lang: Lang) => pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${lang}`);

export const translate = (lang: Lang, key: DictKey) => DICTS[lang][key];

export function useLang() {
  const { lang: param } = useParams();
  const lang: Lang = isLang(param) ? param : "pt";
  return {
    lang,
    t: (key: DictKey) => DICTS[lang][key],
    href: (path: string) => localePath(lang, path),
    pick: (row: object, field: string) => pick(row, field, lang),
  };
}
