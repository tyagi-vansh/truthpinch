import { useState, useEffect, useRef } from "react";
import { wpFetch, normalisePost } from "../lib/wpClient";

/**
 * useWordPress — generic data-fetching hook for the WordPress REST API.
 *
 * Drop-in replacement for the removed useSanity hook.
 * Returns the same { data, loading, error } shape.
 *
 * @param {string|null} endpoint     - WP REST endpoint, e.g. "/posts"
 * @param {object}      [params]     - query params passed to wpFetch
 * @param {*}           [initialData] - value before first load ([] or null)
 * @param {boolean}     [normalise]  - run normalisePost on each result (default true)
 *
 * Usage:
 *   const { data, loading, error } = useWordPress("/posts", { per_page: 4 }, []);
 *   const { data, loading, error } = useWordPress(`/posts`, { slug: "my-slug" }, null);
 */
export function useWordPress(endpoint, params = {}, initialData = null, normalise = true) {
  const [data,    setData]    = useState(initialData);
  const [loading, setLoading] = useState(!!endpoint);
  const [error,   setError]   = useState(null);

  // Stable serialisation for params dependency
  const paramsKey = JSON.stringify(params);
  const abortRef  = useRef(null);

  useEffect(() => {
    if (!endpoint) {
      setLoading(false);
      return;
    }

    // Abort any in-flight request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    wpFetch(endpoint, params, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;

        // normalise: array → map each; single object → normalise once
        if (normalise) {
          if (Array.isArray(result)) {
            setData(result.map(normalisePost));
          } else if (result && typeof result === "object") {
            setData(normalisePost(result));
          } else {
            setData(result);
          }
        } else {
          setData(result);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // intentional cancel
        console.error("[WordPress] fetch error:", err);
        setError(err);
        setLoading(false);
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, paramsKey]);

  return { data, loading, error };
}
