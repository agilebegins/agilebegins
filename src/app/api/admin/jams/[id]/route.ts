import type { NextRequest } from "next/server";
import { run, ok, fail, httpError, readJson } from "@/lib/http";
import { requireAdmin } from "@/middlewares/auth";
import { jamRepository } from "@/repositories/jamRepository";
import { jamService } from "@/services/jamService";
import { jamInputSchema } from "@/validators/jam";
import { toObjectId } from "@/utils/ids";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/jams/[id]">
) {
  return run(async () => {
    await requireAdmin(request);
    const { id } = await params;
    const objectId = toObjectId(id);
    if (!(await jamRepository.findById(objectId))) {
      throw httpError.notFound("Jam not found.");
    }
    const parsed = jamInputSchema.safeParse(await readJson(request));
    if (!parsed.success) return fail(parsed.error);
    await jamService.update(objectId, parsed.data);
    return ok({ message: "Jam updated." });
  });
}
