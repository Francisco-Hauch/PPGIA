import { marked } from "marked";

/**
 * Long project descriptions are Markdown (spec §10). The text comes only from the committee's
 * seed files, so raw HTML in it is trusted; links open normally.
 */
export const markdown = (src: string): string => marked.parse(src, { async: false, gfm: true, breaks: false });
