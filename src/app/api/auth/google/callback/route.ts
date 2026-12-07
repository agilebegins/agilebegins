import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { run } from "@/lib/http";
import { checkState, verifyGoogleCode } from "@/lib/google";
import { googleAuthService } from "@/services/googleAuthService";
import { setAuthCookies } from "@/lib/session";
import { ROLES } from "@/lib/constants";
import { safeReturnTo } from "@/lib/returnTo";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/google/callback?code=...&state=...
 * Google redirects here after consent. Verifies state (CSRF), exchanges the
 * code, creates/links the student as pre-verified, sets session cookies and
 * redirects to the requested internal return path.
 */
export async function GET(request: NextRequest) {
  return run(async () => {
    const params = request.nextUrl.searchParams;
    const code = params.get("code");
    const state = params.get("state") ?? "";
    const lastDot = state.lastIndexOf(".");
    const signed = lastDot > 0 ? state.slice(0, lastDot) : "";
    let decodedReturnTo: string | null = null;
    try {
      decodedReturnTo =
        lastDot > 0 ? decodeURIComponent(state.slice(lastDot + 1)) : null;
    } catch {
      decodedReturnTo = null;
    }
    const validState =
      Boolean(signed) &&
      decodedReturnTo !== null &&
      checkState(signed, decodedReturnTo);
    const returnTo =
      decodedReturnTo && decodedReturnTo !== "__default__"
        ? safeReturnTo(decodedReturnTo)
        : null;

    if (params.get("error") || !code) {
      const url = new URL("/login", request.url);
      url.searchParams.set("error", "google_cancelled");
      if (validState && returnTo) url.searchParams.set("next", returnTo);
      return NextResponse.redirect(url);
    }

    if (!validState) {
      const url = new URL("/login", request.url);
      url.searchParams.set("error", "google_invalid");
      return NextResponse.redirect(url);
    }

    const profile = await verifyGoogleCode(code);
    const result = await googleAuthService.loginWithGoogle(profile);
    const requestedDestination =
      returnTo ?? (result.user.role === ROLES.ADMIN ? "/admin" : "/");
    const dest =
      result.user.role !== ROLES.ADMIN &&
      (requestedDestination === "/admin" ||
        requestedDestination.startsWith("/admin/"))
        ? "/"
        : requestedDestination;
    const response = NextResponse.redirect(new URL(dest, request.url));
    return setAuthCookies(
      response,
      result.accessToken,
      result.refreshToken
    );
  });
}
