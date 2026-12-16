"use client";

import { usePathname } from "next/navigation";
import { findActiveNavInfo } from "@/lib/nav/breadcrumb";

export function Breadcrumb() {
  const pathname = usePathname();
  const active = findActiveNavInfo(pathname);

  if (!active) return null;

  return (
    <p className="text-xs text-text-muted">
      {active.groupLabel} / <span className="font-semibold text-text">{active.itemLabel}</span>
    </p>
  );
}
