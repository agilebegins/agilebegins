import type { NextRequest } from "next/server";
import { run, ok, httpError } from "@/lib/http";
import { requireAuth } from "@/middlewares/auth";
import { isEmailVerified } from "@/models/user";
import { RATE_LIMITS, RATE_LIMIT_SCOPE } from "@/lib/constants";
import { rateLimit } from "@/middlewares/rateLimit";
import { jamService } from "@/services/jamService";

export const dynamic = "force-dynamic";

export async function POST(
  request: NextRequest,
  { params }: RouteContext<"/api/jams/[slug]/registrations">
) {
  return run(async () => {
    const blocked = rateLimit(request, {
      scope: RATE_LIMIT_SCOPE.JAM_REGISTER,
      ...RATE_LIMITS.JAM_REGISTER,
    });
    if (blocked) return blocked;
    const user = await requireAuth(request);
    if (!isEmailVerified(user)) {
      throw httpError.forbidden("Verify your email before claiming a seat.");
    }
    const { slug } = await params;
    const registration = await jamService.register(slug, user);
    return ok(
      { registrationId: registration._id.toString(), message: "Your seat is claimed." },
      { status: 201 }
    );
  });
}
