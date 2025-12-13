import { useEffect, useState } from "react";

export function useFetchEmployees(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const ctrl = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(url, { signal: ctrl.signal });

        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          throw new Error("Response is not JSON");
        }
        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }

        const json = await res.json();
        setData(json);
      } catch (e) {
        if (e.name !== "AbortError") {
          setError(e.message || "Fetch error");
        }
      } finally {
        setLoading(false);
      }
    })();

    return () => ctrl.abort();
  }, [url]);

  return { data, loading, error };
}
