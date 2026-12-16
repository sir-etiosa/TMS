import { createCollectionRepo } from "../collection-repo";
import type { User } from "@/lib/types/user";

const base = createCollectionRepo<User>("users.json");

async function findByEmail(email: string): Promise<User | null> {
  const rows = await base.list();
  return rows.find((row) => row.email === email) ?? null;
}

export const usersRepo = { ...base, findByEmail };
