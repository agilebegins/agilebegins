import type { NextRequest } from "next/server";
import { run, ok, fail, readJson } from "@/lib/http";
import { requireAdmin } from "@/middlewares/auth";
import { jamService } from "@/services/jamService";
import { jamInputSchema } from "@/validators/jam";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  return run(async () => {
    await requireAdmin(request);
    return ok({ jams: await jamService.listAdmin() });
  });
}

export async function POST(request: NextRequest) {
  return run(async () => {
    await requireAdmin(request);
    const body = await readJson(request);
    const parsed = jamInputSchema.safeParse(body);
    if (!parsed.success) return fail(parsed.error);
    return ok({ jam: await jamService.create(parsed.data) }, { status: 201 });
  });
}
