import { Suspense } from "react";
import type { Metadata } from "next";
import ForgotPasswordForm from "./ForgotPasswordForm";
import { AuthHeader } from "@/app/AuthHeader";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your AgileBegins password with an emailed code.",
};

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-10">
      <AuthHeader />
      <div className="mt-5 rounded border-2 border-border-dark bg-surface-canvas p-6 shadow-[4px_4px_0px_#000000] sm:p-8">
        <h1 className="font-display-hero text-2xl uppercase tracking-wide text-ink">Forgot password</h1>
        <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
          Enter your email to get a 4-digit reset code, then set a new
          password.
        </p>
        <Suspense>
          <ForgotPasswordForm />
        </Suspense>
      </div>
    </main>
  );
}
