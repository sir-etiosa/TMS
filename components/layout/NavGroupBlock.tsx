import type { NavGroup } from "@/lib/nav/nav-config";
import { NavLink } from "./NavLink";

interface NavGroupBlockProps {
  group: NavGroup;
  pathname: string;
}

export function NavGroupBlock({ group, pathname }: NavGroupBlockProps) {
  return (
    <div>
      <p className="px-2.5 pb-1.5 font-display text-[11px] font-bold uppercase tracking-widest text-accent-2">
        {group.label}
      </p>
      <div className="flex flex-col gap-0.5">
        {group.items.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            active={pathname.startsWith(item.href)}
          />
        ))}
      </div>
    </div>
  );
}
