import { navGroups } from "./nav-config";

export interface ActiveNavInfo {
  groupLabel: string;
  itemLabel: string;
}

export function findActiveNavInfo(pathname: string): ActiveNavInfo | null {
  for (const group of navGroups) {
    for (const item of group.items) {
      if (pathname.startsWith(item.href)) {
        return { groupLabel: group.label, itemLabel: item.label };
      }
    }
  }
  return null;
}
