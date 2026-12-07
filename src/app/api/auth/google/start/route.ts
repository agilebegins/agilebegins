import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { run } from "@/lib/http";
import { buildGoogleAuthUrl, signState } from "@/lib/google";
import { safeReturnTo } from "@/lib/returnTo";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/google/start?next=/workshops
 * Redirects to Google's consent screen. Used by both login and signup —
 * Google tells us the verified email, so one button covers both.
 */
export async function GET(request: NextRequest) {
  return run(async () => {
    const requestedNext = request.nextUrl.searchParams.get("next");
    const returnTo = requestedNext ? safeReturnTo(requestedNext) : "__default__";
    const state = signState(returnTo);
    const encodedReturnTo = encodeURIComponent(returnTo).replace(/\./g, "%2E");
    const url = buildGoogleAuthUrl(`${state}.${encodedReturnTo}`);
    return NextResponse.redirect(url);
  });
}
