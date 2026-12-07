"use client";

import { Suspense } from "react";
import { FcGoogle } from "react-icons/fc";
import { useSearchParams } from "next/navigation";
import { safeReturnTo } from "@/lib/returnTo";

function GoogleButton({ label }: { label: string }) {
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
      className="flex items-center justify-center gap-2.5 rounded border-2 border-border-dark bg-white px-4 py-2.5 text-sm text-ink shadow-[4px_4px_0px_#000000] transition-colors hover:bg-surface-container-low"
    >
      <FcGoogle size={18} aria-hidden="true" />
      {label}
    </a>
  );
}

export function GoogleSignInButton() {
  return (
    <Suspense>
      <GoogleButton label="Continue with Google" />
    </Suspense>
  );
}