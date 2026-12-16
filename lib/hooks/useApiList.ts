"use client";

import { useEffect, useState } from "react";

interface ApiListState<T> {
  data: T[];
  loading: boolean;
  error: string | null;
}

export function useApiList<T>(endpoint: string): ApiListState<T> {
  const [state, setState] = useState<ApiListState<T>>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    fetch(endpoint)
      .then((response) => response.json())
      .then((body) => {
        if (cancelled) return;
        setState({ data: body.data ?? [], loading: false, error: null });
      })
      .catch(() => {
        if (cancelled) return;
        setState({ data: [], loading: false, error: "Failed to load." });
      });

    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  return state;
}
