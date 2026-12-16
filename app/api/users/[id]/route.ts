import { NextResponse } from "next/server";
import { withAuth } from "@/lib/api/handlers";
import { usersRepo } from "@/lib/data/repositories/users";
import { toPublicUser } from "@/lib/data/to-public-user";
import type { User } from "@/lib/types/user";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export const PATCH = withAuth(async function PATCH(
  request: Request,
  context: RouteContext,
) {
  const { id } = await context.params;
  const patch = (await request.json()) as Partial<User>;
  const updated = await usersRepo.update(id, patch);

  if (!updated) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ data: toPublicUser(updated) });
});
