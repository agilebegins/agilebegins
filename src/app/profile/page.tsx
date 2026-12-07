import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthHeader } from "@/app/AuthHeader";
import { LogoutLink } from "@/app/LogoutLink";
import { getSessionUser } from "@/middlewares/auth";
import { isEmailVerified } from "@/models/user";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your profile",
  description: "View your AgileBegins account and settings.",
};

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent("/profile")}`);
  }

  const displayName = user.displayName?.trim() || user.name;
  const verified = isEmailVerified(user);

  return (
    <main className="min-h-screen bg-surface px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-2xl">
        <AuthHeader />

        <header className="mt-8">
          <p className="font-label-mono-sm text-xs uppercase tracking-widest text-brand-blue">
            Your account
          </p>
          <h1 className="mt-2 font-display-hero text-3xl uppercase tracking-wide text-ink">
            Profile
          </h1>
        </header>

        <section className="mt-5 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:p-7">
          <h2 className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">
            Account details
          </h2>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="font-label-mono-sm text-xs uppercase tracking-wide text-on-surface-variant">
                Name
              </dt>
              <dd className="mt-1 text-sm text-ink">{displayName}</dd>
            </div>
            <div>
              <dt className="font-label-mono-sm text-xs uppercase tracking-wide text-on-surface-variant">
                Email
              </dt>
              <dd className="mt-1 break-all text-sm text-ink">{user.email}</dd>
            </div>
            <div>
              <dt className="font-label-mono-sm text-xs uppercase tracking-wide text-on-surface-variant">
                Account type
              </dt>
              <dd className="mt-1 text-sm capitalize text-ink">{user.role}</dd>
            </div>
            <div>
              <dt className="font-label-mono-sm text-xs uppercase tracking-wide text-on-surface-variant">
                Email status
              </dt>
              <dd className="mt-1 text-sm text-ink">
                {verified ? (
                  "Verified"
                ) : (
                  <Link
                    href="/verify-email?next=%2Fprofile"
                    className="text-brand-blue underline"
                  >
                    Verify your email
                  </Link>
                )}
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-5 flex flex-col gap-4 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h2 className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">
              Settings
            </h2>
            <p className="mt-1 text-sm text-on-surface-variant">
              Sign out of your AgileBegins account.
            </p>
          </div>
          <LogoutLink
            label="Log out"
            className="inline-flex shrink-0 items-center justify-center rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[3px_3px_0px_#000000] transition-all hover:bg-brand-blue hover:text-white"
          />
        </section>
      </div>
    </main>
  );
}
