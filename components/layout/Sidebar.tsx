"use client";

import { usePathname } from "next/navigation";
import { navGroups } from "@/lib/nav/nav-config";
import { SidebarBrand } from "./SidebarBrand";
import { NavGroupBlock } from "./NavGroupBlock";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-60 shrink-0 flex-col overflow-y-auto bg-ink px-3 py-4">
      <SidebarBrand />
      <nav className="flex flex-col gap-4">
        {navGroups.map((group) => (
          <NavGroupBlock key={group.label} group={group} pathname={pathname} />
        ))}
      </nav>
    </aside>
  );
}
