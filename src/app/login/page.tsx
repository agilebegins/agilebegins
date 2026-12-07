import { Suspense } from "react";
import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import { GoogleSignInButton } from "@/app/GoogleSignInButton";
import { AuthHeader } from "@/app/AuthHeader";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your AgileBegins account.",
};

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-10">
      <AuthHeader />
      <div className="mt-5 rounded border-2 border-border-dark bg-surface-canvas p-6 shadow-[4px_4px_0px_#000000] sm:p-8">
        <h1 className="font-display-hero text-2xl uppercase tracking-wide text-ink">Log in</h1>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
          Welcome back. Enter your account details to continue.
        </p>
        <div className="mt-6">
          <GoogleSignInButton />
        </div>
        <div className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-surface-container-high" />
          <span className="font-label-mono-sm text-xs uppercase tracking-wide text-on-surface-variant">or</span>
          <span className="h-px flex-1 bg-surface-container-high" />
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
