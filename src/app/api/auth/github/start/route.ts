import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { run } from "@/lib/http";
import {
  buildGithubAuthUrl,
  GITHUB_STATE_COOKIE,
  GITHUB_STATE_MAX_AGE_SECONDS,
  signGithubState,
} from "@/lib/github";
import { safeReturnTo } from "@/lib/returnTo";
import { getSessionUser } from "@/middlewares/auth";
import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/github/start?next=/workshops
 * Redirects to GitHub's consent screen. Used by both login and signup —
 * GitHub tells us the verified email, so one button covers both.
 */
export async function GET(request: NextRequest) {
  return run(async () => {
    const requestedNext = request.nextUrl.searchParams.get("next");
    const returnTo = requestedNext ? safeReturnTo(requestedNext) : "__default__";
    const user = await getSessionUser();
    const signedState = signGithubState(returnTo, user?._id.toString());
    const encodedReturnTo = encodeURIComponent(returnTo).replace(/\./g, "%2E");
    const state = `${signedState}.${encodedReturnTo}`;
    const response = NextResponse.redirect(buildGithubAuthUrl(state));
    response.cookies.set(GITHUB_STATE_COOKIE, state, {
      httpOnly: true,
      secure: env.isProduction(),
      sameSite: "lax",
      path: "/api/auth/github/callback",
      maxAge: GITHUB_STATE_MAX_AGE_SECONDS,
    });
    return response;
  });
}