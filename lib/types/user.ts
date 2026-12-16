export type UserRole =
  | "SUPER_ADMIN"
  | "OPS_MANAGER"
  | "SUPPORT_AGENT"
  | "FINANCE";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  status: "active" | "suspended";
  lastLoginAt: string | null;
}

export type PublicUser = Omit<User, "passwordHash">;
