import { NextResponse } from "next/server";
import { withAuth } from "@/lib/api/handlers";
import { usersRepo } from "@/lib/data/repositories/users";
import { toPublicUser } from "@/lib/data/to-public-user";

export const GET = withAuth(async function GET() {
  const rows = await usersRepo.list();
  return NextResponse.json({ data: rows.map(toPublicUser) });
});
