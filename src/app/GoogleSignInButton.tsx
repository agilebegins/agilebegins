"use client";

import { Suspense } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { useSearchParams } from "next/navigation";
import { safeReturnTo } from "@/lib/returnTo";

function GoogleButton() {
  const searchParams = useSearchParams();
  const requestedNext = searchParams.get("next");
  const href = requestedNext
    ? `/api/auth/google/start?next=${encodeURIComponent(
        safeReturnTo(requestedNext)
      )}`
    : "/api/auth/google/start";
  return (
    <a
      href={href}
      aria-label="Continue with Google"
      title="Continue with Google"
      className="flex size-12 items-center justify-center rounded border-2 border-border-dark bg-white text-ink shadow-[3px_3px_0px_#000000] transition-all hover:-translate-y-0.5 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
    >
      <FcGoogle size={22} aria-hidden="true" />
    </a>
  );
}

function GithubButton() {
  const searchParams = useSearchParams();
  const requestedNext = searchParams.get("next");
  const href = requestedNext
    ? `/api/auth/github/start?next=${encodeURIComponent(
        safeReturnTo(requestedNext)
      )}`
    : "/api/auth/github/start";
  return (
    <a
      href={href}
      aria-label="Continue with GitHub"
      title="Continue with GitHub"
      className="flex size-12 items-center justify-center rounded border-2 border-border-dark bg-white text-ink shadow-[3px_3px_0px_#000000] transition-all hover:-translate-y-0.5 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
    >
      <FaGithub size={22} aria-hidden="true" />
    </a>
  );
}

export function GoogleSignInButton() {
  return (
    <Suspense fallback={<div className="h-12" aria-hidden="true" />}>
      <div className="flex items-center justify-center gap-3">
        <GoogleButton />
        <GithubButton />
      </div>
    </Suspense>
  );
}