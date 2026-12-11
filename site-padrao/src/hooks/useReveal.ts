import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Elements with `.rv` animate in (CSS `rise`) when they enter the viewport.
 * Without JS or IntersectionObserver the animation simply runs on load (prerendered HTML stays visible).
 */
export function useReveal() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("js-reveal");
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
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, search]);
}
