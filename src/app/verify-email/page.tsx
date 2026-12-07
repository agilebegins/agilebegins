import { Suspense } from "react";
import type { Metadata } from "next";
import VerifyEmailClient from "./VerifyEmailClient";
import { AuthHeader } from "@/app/AuthHeader";

export const metadata: Metadata = {
  title: "Verify email",
  description: "Confirm your AgileBegins email address.",
};

export default function VerifyEmailPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-10">
      <AuthHeader />
      <div className="mt-5 rounded border-2 border-border-dark bg-surface-canvas p-6 shadow-[4px_4px_0px_#000000] sm:p-8">
        <h1 className="font-display-hero text-2xl uppercase tracking-wide text-ink">Verify your email</h1>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
          We sent you a verification link. Click it to confirm your email,
          then continue.
        </p>
        <Suspense>
          <VerifyEmailClient />
        </Suspense>
      </div>
    </main>
  );
}
