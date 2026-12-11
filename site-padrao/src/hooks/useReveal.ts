import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Elements with `.rv` animate in (CSS `rise`) when they enter the viewport.
 * Without JS or IntersectionObserver the animation simply runs on load (prerendered HTML stays visible).
 * Elements mounted later (results rendered after hydration, filter changes) are picked up by a MutationObserver.
 */
export function useReveal() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const watch = (root: ParentNode) => root.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    watch(document);
    const mo = typeof MutationObserver === "undefined" ? undefined : new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(".rv:not(.in)")) io.observe(n);
          watch(n);
        });
      }
    });
    mo?.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo?.disconnect();
    };
  }, [pathname, search]);
}
