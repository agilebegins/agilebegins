import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { run } from "@/lib/http";
import {
  checkGithubState,
  GITHUB_STATE_COOKIE,
  verifyGithubCode,
} from "@/lib/github";
import { githubAuthService } from "@/services/githubAuthService";
import { setAuthCookies } from "@/lib/session";
import { ROLES } from "@/lib/constants";
import { safeReturnTo } from "@/lib/returnTo";
import { getSessionUser } from "@/middlewares/auth";
import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

function clearStateCookie(response: NextResponse): NextResponse {
  response.cookies.set(GITHUB_STATE_COOKIE, "", {
    httpOnly: true,
    secure: env.isProduction(),
    sameSite: "lax",
    path: "/api/auth/github/callback",
    maxAge: 0,
  });
  return response;
}

function loginRedirect(error: string): NextResponse {
  const url = new URL("/login", env.appUrl());
  url.searchParams.set("error", error);
  return clearStateCookie(NextResponse.redirect(url));
}

export async function GET(request: NextRequest) {
  return run(async () => {
    const params = request.nextUrl.searchParams;
    const code = params.get("code");
    const state = params.get("state") ?? "";
    const cookieState = request.cookies.get(GITHUB_STATE_COOKIE)?.value ?? "";
    const lastDot = state.lastIndexOf(".");
    const signedState = lastDot > 0 ? state.slice(0, lastDot) : "";
    let decodedReturnTo: string | null = null;
    try {
      decodedReturnTo =
        lastDot > 0 ? decodeURIComponent(state.slice(lastDot + 1)) : null;
    } catch {
      decodedReturnTo = null;
    }

    const currentUser = await getSessionUser();
    const validState =
      state.length > 0 &&
      state === cookieState &&
      decodedReturnTo !== null &&
      checkGithubState(
        signedState,
        decodedReturnTo,
        currentUser?._id.toString()
      );
    const returnTo =
      decodedReturnTo && decodedReturnTo !== "__default__"
        ? safeReturnTo(decodedReturnTo)
        : null;

    if (params.get("error") || !code) {
      const url = new URL("/login", env.appUrl());
      url.searchParams.set("error", "github_cancelled");
      if (validState && returnTo) url.searchParams.set("next", returnTo);
      return clearStateCookie(NextResponse.redirect(url));
    }

    if (!validState) {
      return loginRedirect("github_invalid");
    }

    const identity = await verifyGithubCode(code);
    const result = await githubAuthService.callback(identity, currentUser);
    const requestedDestination =
      returnTo ?? (result.user.role === ROLES.ADMIN ? "/admin" : "/");
    const destination =
      result.user.role !== ROLES.ADMIN &&
      (requestedDestination === "/admin" ||
        requestedDestination.startsWith("/admin/"))
        ? "/"
        : requestedDestination;
    const response = clearStateCookie(
      NextResponse.redirect(new URL(destination, env.appUrl()))
    );
    return setAuthCookies(response, result.accessToken, result.refreshToken);
  });
}
