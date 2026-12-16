import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss, { type AtRule, type Rule } from "postcss";

const FILES = ["tokens.css", "base.css", "lsc.css"];
// Vitest runs from the project root (where vitest.config.ts lives).
const root = postcss.parse(FILES.map((f) => readFileSync(join("src", "styles", f), "utf8")).join("\n"));

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

/**
 * Value of `prop` for `selector` as the cascade would resolve it among rules with exactly that
 * media condition (`media` undefined = top level). Last declaration wins, like in the browser.
 * jsdom does no layout or media queries, so tests check the stylesheet contract instead.
 */
export function decl(selector: string, prop: string, media?: string): string | undefined {
  let found: string | undefined;
  root.walkRules((rule: Rule) => {
    const parent = rule.parent;
    const at = parent?.type === "atrule" ? (parent as AtRule) : undefined;
    if (media === undefined ? at !== undefined : !at || at.name !== "media" || norm(at.params) !== norm(media)) return;
    if (!rule.selectors.map(norm).includes(norm(selector))) return;
    rule.walkDecls(prop, (d) => {
      found = d.value;
    });
  });
  return found;
}

/** Parses a px value ("16px" → 16); NaN for anything else. */
export const px = (v: string | undefined) => (v && /^-?[\d.]+px$/.test(v) ? parseFloat(v) : NaN);
