import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthHeader } from "@/app/AuthHeader";
import { LogoutLink } from "@/app/LogoutLink";
import { loadGithubActivity, type GithubActivity } from "@/lib/githubActivity";
import { getSessionUser } from "@/middlewares/auth";
import { isEmailVerified } from "@/models/user";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your profile",
  description: "View your AgileBegins account and GitHub activity.",
};

function contributionColor(count: number): string {
  if (count === 0) return "#e8e8e8";
  if (count <= 2) return "#c8e6a0";
  if (count <= 5) return "#9bd36a";
  if (count <= 9) return "#61b94d";
  return "#2f8f46";
}

function ContributionHeatmap({
  activity,
}: {
  activity: GithubActivity;
}) {
  return (
    <div>
      <div
        role="list"
        aria-label="Daily GitHub contributions over the past year"
        className="grid w-max grid-flow-col grid-rows-7 gap-1"
        style={{ gridAutoColumns: "0.7rem" }}
      >
        {activity.weeks.flatMap((week) =>
          week.map((day) => (
            <span
              key={day.date}
              role="listitem"
              aria-label={`${day.date}: ${day.count} contributions`}
              title={`${day.date}: ${day.count} contributions`}
              className="size-3 rounded-[3px] ring-1 ring-black/5"
              style={{ backgroundColor: contributionColor(day.count) }}
            />
          ))
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 text-xs text-on-surface-variant">
        <span>Each square represents one day</span>
        <div className="flex shrink-0 items-center gap-1.5" aria-label="Contribution levels">
          <span>Less</span>
          {[0, 1, 3, 6, 10].map((count) => (
            <span
              key={count}
              aria-hidden="true"
              className="size-3 rounded-[3px] ring-1 ring-black/5"
              style={{ backgroundColor: contributionColor(count) }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail?: string;
}) {
  return (
    <div className="rounded border border-border-dark/15 bg-surface p-4">
      <p className="font-label-mono-sm text-[11px] uppercase tracking-wide text-on-surface-variant">
        {label}
      </p>
      <p className="mt-2 font-display-hero text-2xl text-ink">{value}</p>
      {detail && <p className="mt-1 text-xs text-on-surface-variant">{detail}</p>}
    </div>
  );
}

function GitHubActivitySection({
  githubId,
  githubUsername,
  activityResult,
}: {
  githubId?: string;
  githubUsername?: string;
  activityResult: Awaited<ReturnType<typeof loadGithubActivity>> | null;
}) {
  const activity =
    activityResult?.kind === "ready" ? activityResult.activity : null;
  const username = activity?.login ?? githubUsername;
  const totalRepositories = activity
    ? activity.publicRepositories + activity.privateRepositories
    : 0;
  const formatter = new Intl.NumberFormat("en");

  return (
    <section className="mt-6 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-label-mono-sm text-xs uppercase tracking-widest text-brand-blue">
            Your activity
          </p>
          <h2 className="mt-1 font-display-hero text-xl uppercase tracking-wide text-ink">
            GitHub
          </h2>
          {username && (
            <p className="mt-1 text-sm text-on-surface-variant">@{username}</p>
          )}
        </div>
        {activity && (
          <a
            href={activity.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="w-fit rounded border border-border-dark/20 px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface"
          >
            View GitHub profile
          </a>
        )}
      </div>

      {!githubId ? (
        <div className="mt-5 rounded border border-border-dark/15 bg-surface p-4">
          <p className="text-sm leading-relaxed text-on-surface-variant">
            Connect GitHub to view your contribution calendar and repository
            totals. Only your account&apos;s own activity is shown here.
          </p>
          <Link
            href="/api/auth/github/start?next=%2Fprofile"
            className="mt-4 inline-flex rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[3px_3px_0px_#000000] transition-all hover:bg-brand-blue hover:text-white"
          >
            Connect GitHub
          </Link>
        </div>
      ) : activity ? (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            <MetricCard
              label="Contributions"
              value={formatter.format(activity.totalContributions)}
              detail="past year"
            />
            <MetricCard
              label="Repositories"
              value={formatter.format(totalRepositories)}
              detail={`${formatter.format(activity.publicRepositories)} public · ${formatter.format(activity.privateRepositories)} private`}
            />
            <MetricCard
              label="Commits"
              value={formatter.format(activity.commits)}
              detail="past year"
            />
            <MetricCard
              label="Pull requests"
              value={formatter.format(activity.pullRequests)}
              detail="past year"
            />
            <MetricCard
              label="Issues"
              value={formatter.format(activity.issues)}
              detail="past year"
            />
            <MetricCard
              label="Followers"
              value={formatter.format(activity.followers)}
              detail={`${formatter.format(activity.following)} following`}
            />
          </div>

          <div className="mt-5 rounded border border-border-dark/15 bg-surface p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">
                Contribution calendar
              </h3>
              <p className="text-sm text-on-surface-variant">
                {formatter.format(activity.totalContributions)} contributions
                in the past year
              </p>
            </div>
            <div className="overflow-x-auto pb-2">
              <ContributionHeatmap activity={activity} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-on-surface-variant">
              Counts come from GitHub&apos;s contribution calendar. Private
              repository activity is included only in aggregate; repository
              names and code are not displayed.
            </p>
          </div>
          <p className="mt-4 text-right text-xs text-on-surface-variant">
            <Link
              href="/api/auth/github/start?next=%2Fprofile"
              className="underline underline-offset-2 hover:text-ink"
            >
              Refresh GitHub authorization
            </Link>
          </p>
        </>
      ) : (
        <div className="mt-5 rounded border border-border-dark/15 bg-surface p-4">
          <p className="text-sm leading-relaxed text-on-surface-variant">
            {activityResult?.kind === "unavailable"
              ? activityResult.message
              : "GitHub is linked, but activity access needs to be refreshed."}
          </p>
          {(activityResult?.kind !== "unavailable" ||
            activityResult.reconnect) && (
            <Link
              href="/api/auth/github/start?next=%2Fprofile"
              className="mt-4 inline-flex rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[3px_3px_0px_#000000] transition-all hover:bg-brand-blue hover:text-white"
            >
              Reconnect GitHub
            </Link>
          )}
        </div>
      )}
    </section>
  );
}

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent("/profile")}`);
  }

  const githubActivity =
    user.githubId && user.githubAccessToken
      ? await loadGithubActivity(user.githubAccessToken)
      : null;
  const displayName = user.displayName?.trim() || user.name;
  const verified = isEmailVerified(user);

  return (
    <main className="min-h-screen bg-surface px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-5xl">
        <AuthHeader />

        <header className="mt-8 border-b-2 border-border-dark pb-5">
          <p className="font-label-mono-sm text-xs uppercase tracking-widest text-brand-blue">
            Your account
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display-hero text-3xl uppercase tracking-wide text-ink">
                {displayName}
              </h1>
              <p className="mt-1 text-sm text-on-surface-variant">
                Agile Begins profile
              </p>
            </div>
            <span className="rounded border border-border-dark/20 bg-surface-canvas px-3 py-1.5 font-label-mono-sm text-xs uppercase text-ink">
              {user.role}
            </span>
          </div>
        </header>

        <section className="mt-6 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:p-7">
          <h2 className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">
            Account details
          </h2>
          <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <div>
              <dt className="font-label-mono-sm text-xs uppercase tracking-wide text-on-surface-variant">
                Email
              </dt>
              <dd className="mt-1 break-all text-sm text-ink">{user.email}</dd>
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
                    className="text-brand-blue underline underline-offset-2"
                  >
                    Verify your email
                  </Link>
                )}
              </dd>
            </div>
          </dl>
        </section>

        <GitHubActivitySection
          githubId={user.githubId}
          githubUsername={user.githubUsername}
          activityResult={githubActivity}
        />

        <section className="mt-6 flex flex-col gap-4 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:flex-row sm:items-center sm:justify-between sm:p-7">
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
