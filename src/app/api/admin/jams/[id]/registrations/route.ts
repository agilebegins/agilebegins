import type { NextRequest } from "next/server";
import { run, ok, httpError, readJson } from "@/lib/http";
import { requireAdmin } from "@/middlewares/auth";
import { jamRepository } from "@/repositories/jamRepository";
import { jamRegistrationRepository } from "@/repositories/jamRegistrationRepository";
import { csvCell } from "@/lib/sanitize";
import { toCsv } from "@/utils/csv";
import { toObjectId } from "@/utils/ids";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/jams/[id]/registrations">
) {
  return run(async () => {
    await requireAdmin(request);
    const { id } = await params;
    const jamId = toObjectId(id);
    const jam = await jamRepository.findById(jamId);
    if (!jam) throw httpError.notFound("Jam not found.");
    const registrations = await jamRegistrationRepository.listByJam(jamId);
    if (request.nextUrl.searchParams.get("format") === "csv") {
      const csv = toCsv(
        ["Name", "Email", "Registered At", "Attended"],
        registrations.map((registration) => [
          csvCell(registration.name),
          csvCell(registration.email),
          csvCell(registration.createdAt),
          registration.attendance ? "Yes" : "No",
        ])
      );
      return new Response(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${jam.slug}-registrations.csv"`,
        },
      });
    }
    return ok({ registrations });
  });
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext<"/api/admin/jams/[id]/registrations">
) {
  return run(async () => {
    await requireAdmin(request);
    const { id } = await params;
    const jamId = toObjectId(id);
    const body = await readJson(request);
    if (typeof body.registrationId !== "string" || typeof body.attendance !== "boolean") {
      throw httpError.badRequest("A registration id and attendance value are required.");
    }
    const updated = await jamRegistrationRepository.setAttendance(
      toObjectId(body.registrationId),
      jamId,
      body.attendance
    );
    if (!updated) throw httpError.notFound("Jam registration not found.");
    return ok({ message: "Attendance updated." });
  });
}
