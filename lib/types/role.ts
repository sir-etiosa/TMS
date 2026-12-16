import type { UserRole } from "./user";

export interface Role {
  id: string;
  name: UserRole;
  label: string;
  permissions: string[];
}
