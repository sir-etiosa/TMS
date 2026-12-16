import Link from "next/link";
import type { NavItem } from "@/lib/nav/nav-config";

interface NavLinkProps {
  item: NavItem;
  active: boolean;
}

export function NavLink({ item, active }: NavLinkProps) {
  const base =
    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors";
  const state = active
    ? "bg-ink-raised font-semibold text-ink-text"
    : "text-ink-text-dim hover:text-ink-text";

  return (
    <Link href={item.href} className={[base, state].join(" ")}>
      <span
        className={[
          "h-1.5 w-1.5 rounded-full",
          active ? "bg-accent" : "bg-ink-border",
        ].join(" ")}
      />
      <span className="flex-1">{item.label}</span>
      {item.badge && (
        <span className="rounded-full bg-ink-border px-1.5 text-[10px] font-mono text-ink-text-dim">
          {item.badge}
        </span>
      )}
    </Link>
  );
}
