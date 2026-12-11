import { Fragment } from "react";

const fold = (c: string) => c.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Wraps the accent-insensitive matches of `q` (already normalized) in <mark>. */
export function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  // Fold char by char so indexes in the folded string map back to the original text.
  const chars = [...text];
  let folded = "";
  const at: number[] = [];
  chars.forEach((c, i) => {
    for (const f of fold(c)) {
      folded += f;
      at.push(i);
    }
  });
  const parts: { s: string; hit: boolean }[] = [];
  let from = 0;
  let idx = folded.indexOf(q);
  while (idx !== -1 && q.length > 0) {
    const start = at[idx]!;
    const end = at[idx + q.length - 1]! + 1;
    if (start > from) parts.push({ s: chars.slice(from, start).join(""), hit: false });
    parts.push({ s: chars.slice(start, end).join(""), hit: true });
    from = end;
    idx = folded.indexOf(q, idx + q.length);
  }
  if (from < chars.length) parts.push({ s: chars.slice(from).join(""), hit: false });
  return <>{parts.map((p, i) => (p.hit ? <mark key={i}>{p.s}</mark> : <Fragment key={i}>{p.s}</Fragment>))}</>;
}
