import { useSyncExternalStore } from "react";
import { useSearchParams } from "react-router";

const noop = () => () => {};

/** false while prerendering and hydrating, true afterwards (and in client-only renders). */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

/**
 * Filter state kept in the query string. Pages are prerendered without a query, so params are
 * read only after hydration — the first client render matches the static HTML.
 */
export function useUrlParams() {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const get = (key: string) => (hydrated ? (params.get(key) ?? "") : "");
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  return { get, set };
}
