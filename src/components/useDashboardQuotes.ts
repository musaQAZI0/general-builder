"use client";

import { useCallback, useEffect, useState } from "react";

export interface QuoteSummary {
  _id: string;
  service?: string;
  message: string;
  postcode?: string;
  timeline?: string;
  budget?: string;
  status: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt?: string;
}

export function useDashboardQuotes() {
  const [quotes, setQuotes] = useState<QuoteSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const reload = useCallback(() => setAttempt(value => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    fetch("/api/quotes", { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error("Unable to load requests");
        return response.json();
      })
      .then(data => setQuotes(data.quotes ?? []))
      .catch(() => { if (!controller.signal.aborted) setError(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);

  return { quotes, loading, error, reload };
}
