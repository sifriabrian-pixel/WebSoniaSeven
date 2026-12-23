"use client";

import { useEffect } from "react";
import { trackViewContent } from "@/lib/analytics";

export default function ViewContentTracker({
  id,
  title,
  value,
  currency,
}: {
  id: string;
  title: string;
  value?: number | null;
  currency?: string;
}) {
  useEffect(() => {
    trackViewContent({ id, title, value: value ?? undefined, currency });
  }, [id, title, value, currency]);

  return null;
}
