"use client";

import { useCallback, useEffect, useState } from "react";

export function useApiObject<T>(endpoint: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch(endpoint)
      .then((response) => response.json())
      .then((body) => {
        if (cancelled) return;
        setData(body.data ?? null);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  const update = useCallback(
    async (patch: Partial<T>) => {
      const response = await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const body = await response.json();
      setData(body.data);
      return body.data as T;
    },
    [endpoint],
  );

  return { data, loading, update };
}
