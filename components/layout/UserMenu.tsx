"use client";

import { useRouter } from "next/navigation";
import type { SessionPayload } from "@/lib/auth/session";

interface UserMenuProps {
  session: SessionPayload;
}

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function UserMenu({ session }: UserMenuProps) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-accent-soft"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-semibold text-ink-text">
        {initialsOf(session.name)}
      </span>
      <span>
        <span className="block text-xs font-semibold text-text">
          {session.name}
        </span>
        <span className="block text-[11px] text-text-muted">
          {session.role}
        </span>
      </span>
    </button>
  );
}
