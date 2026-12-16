import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";

export function withAuth<Args extends unknown[]>(
  handler: (...args: Args) => Promise<Response>,
) {
  return async (...args: Args) => {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    return handler(...args);
  };
}

export function listHandler<T>(list: () => Promise<T[]>) {
  return async function GET() {
    const data = await list();
    return NextResponse.json({ data });
  };
}

export function createHandler<T>(create: (row: T) => Promise<T>) {
  return async function POST(request: Request) {
    const row = (await request.json()) as T;
    const created = await create(row);
    return NextResponse.json({ data: created }, { status: 201 });
  };
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export function updateHandler<T>(
  update: (id: string, patch: Partial<T>) => Promise<T | null>,
) {
  return async function PATCH(request: Request, context: RouteContext) {
    const { id } = await context.params;
    const patch = (await request.json()) as Partial<T>;
    const updated = await update(id, patch);

    if (!updated) {
      return NextResponse.json({ error: "Not found." }, { status: 404 });
    }
    return NextResponse.json({ data: updated });
  };
}
