import { NextResponse } from "next/server";
import { withAuth } from "@/lib/api/handlers";
import { settingsRepo } from "@/lib/data/repositories/settings";
import type { OrgSettings } from "@/lib/types/settings";

export const GET = withAuth(async function GET() {
  const data = await settingsRepo.get();
  return NextResponse.json({ data });
});

export const PATCH = withAuth(async function PATCH(request: Request) {
  const patch = (await request.json()) as Partial<OrgSettings>;
  const data = await settingsRepo.update(patch);
  return NextResponse.json({ data });
});
