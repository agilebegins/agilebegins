"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Blocks,
  MessageCircle,
  Sparkles,
  Trophy,
} from "lucide-react";

interface CampusProfile {
  name: string;
  aisheCode: string;
  isVerifiedCollege: boolean;
}

interface CollegeOption {
  aisheCode: string;
  name: string;
  city: string;
  district: string;
  state: string;
  aliases: string;
  isVerifiedCollege: true;
}

type Props = {
  campus: CampusProfile | null;
  isAuthenticated: boolean;
};

const upcomingFeatures = [
  {
    Icon: Sparkles,
    title: "XP & Gamification",
    description:
      "Earn XP by sharing progress, helping a peer, joining in, and contributing to projects. Your growth reflects how you show up for the community.",
    preview: "Share progress · Help a peer · Build together",
  },
  {
    Icon: Trophy,
    title: "Leaderboards",
    description:
      "Celebrate students and campuses for consistent contributions, collaboration, and useful things built—not just activity for activity's sake.",
    preview: "Consistency · Collaboration · Things built",
  },
  {
    Icon: MessageCircle,
    title: "Discord Integration",
    description:
      "Bring campus conversations into one familiar space to find collaborators, coordinate projects, ask questions, and share wins.",
    preview: "Campus conversations · Project coordination · Shared wins",
  },
  {
    Icon: Blocks,
    title: "Campus Challenges",
    description:
      "Take on short creative briefs with fellow builders. Find a crew, split the work, and turn a campus idea into something real.",
    preview: "Choose a brief → Find a crew → Build together",
  },
];

function isCollegeOption(value: unknown): value is CollegeOption {
  if (typeof value !== "object" || value === null) return false;
  const college = value as Record<string, unknown>;
  return (
    typeof college.aisheCode === "string" &&
    typeof college.name === "string" &&
    typeof college.city === "string" &&
    typeof college.district === "string" &&
    typeof college.state === "string" &&
    typeof college.aliases === "string" &&
    college.isVerifiedCollege === true
  );
}

export default function CampusHQExperience({
  campus,
  isAuthenticated,
}: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CollegeOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const profileHref = isAuthenticated ? "/profile" : "/login?next=%2Fprofile";
  const activeFeature = upcomingFeatures[activeFeatureIndex];

  useEffect(() => {
    const search = query.trim();
    if (search.length < 2) return;

    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `/api/colleges?q=${encodeURIComponent(search)}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("College search request failed.");

        const payload: unknown = await response.json();
        if (!Array.isArray(payload) || !payload.every(isCollegeOption)) {
          throw new Error("College search returned an invalid response.");
        }
        if (active) setResults(payload);
      } catch (searchError) {
        if (searchError instanceof Error && searchError.name === "AbortError") {
          return;
        }
        if (active) {
          setResults([]);
          setError("Campus search is temporarily unavailable. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }, 200);

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="flex w-full flex-col">
      <section className="border-b-2 border-border-dark bg-surface-canvas px-gutter py-space-2xl md:py-space-3xl">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-space-lg">
          <span className="inline-flex border-2 border-border-dark bg-brand-lime px-3 py-1 font-label-mono-bold text-[11px] uppercase tracking-wide text-ink shadow-[2px_2px_0px_#000000]">
            Find your people. Build on campus.
          </span>
          <div className="max-w-4xl">
            <h1 className="font-display-hero text-4xl uppercase leading-tight tracking-tight text-ink sm:text-5xl md:text-6xl">
              Campus <span className="text-brand-blue">HQs</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
              Find your college in the AgileBegins directory and keep your
              campus details up to date as the community grows.
            </p>
          </div>
          <a
            href="#discover"
            className="inline-flex min-h-11 items-center justify-center rounded border-2 border-border-dark bg-brand-lime px-5 py-3 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[3px_3px_0px_#000000] transition-colors hover:bg-brand-blue hover:text-white"
          >
            Explore campuses
          </a>
        </div>
      </section>

      <section className="scroll-mt-28 border-b border-border-dark/15 bg-surface-container-low px-gutter py-space-2xl">
        <div className="mx-auto max-w-6xl">
          <div className="mb-space-lg max-w-2xl">
            <p className="font-label-mono-bold text-xs uppercase tracking-widest text-brand-blue">
              Your campus
            </p>
            <h2 className="mt-2 font-headline-ui-lg text-2xl font-extrabold text-ink sm:text-3xl">
              Your Campus HQ
            </h2>
          </div>

          {campus ? (
            <div className="flex flex-col gap-4 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-headline-ui-sm text-lg font-bold text-ink sm:text-xl">
                    {campus.name}
                  </h3>
                  <span className="rounded border border-border-dark/20 bg-surface-container-low px-2 py-1 font-label-mono-sm text-[10px] uppercase tracking-wide text-on-surface-variant">
                    {campus.isVerifiedCollege
                      ? "Verified directory entry"
                      : "Unverified campus"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  This is the campus saved on your builder profile. HQ
                  membership and member counts are not currently tracked.
                </p>
                {campus.aisheCode && (
                  <p className="mt-2 font-label-mono-sm text-xs text-on-surface-variant">
                    AISHE code: {campus.aisheCode}
                  </p>
                )}
              </div>
              <Link
                href={profileHref}
                className="inline-flex min-h-10 shrink-0 items-center justify-center rounded border-2 border-border-dark bg-surface px-4 py-2.5 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[2px_2px_0px_#000000] transition-colors hover:bg-brand-lime"
              >
                Manage campus profile
              </Link>
            </div>
          ) : (
            <div className="rounded border-2 border-dashed border-border-dark/30 bg-surface-canvas p-5 sm:p-6">
              <h3 className="font-headline-ui-sm text-lg font-bold text-ink">
                No campus saved yet
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
                Add your college to your builder profile so your campus details
                are ready as Campus HQ features become available.
              </p>
              <Link
                href={profileHref}
                className="mt-4 inline-flex min-h-10 items-center justify-center rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[2px_2px_0px_#000000] transition-colors hover:bg-brand-blue hover:text-white"
              >
                Add your campus
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="border-b-2 border-border-dark bg-surface-container-low px-gutter py-space-2xl md:py-space-3xl">
        <div className="mx-auto max-w-6xl">
          <div className="mb-space-xl flex flex-col gap-space-md sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-label-mono-bold text-xs uppercase tracking-widest text-brand-blue">
                The campus community is growing
              </p>
              <h2
                id="campus-community-heading"
                className="mt-2 font-headline-ui-lg text-2xl font-extrabold text-ink sm:text-3xl md:text-4xl"
              >
                More Coming to Campus HQs
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">
                Campus is better when people learn, make, and show up for each
                other. Here&apos;s a glimpse of what your community will be able
                to do together.
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded border-2 border-border-dark bg-brand-lime px-3 py-1.5 font-label-mono-bold text-[10px] uppercase tracking-wide text-ink shadow-[2px_2px_0px_#000000]">
              <span className="size-2 rounded-full bg-brand-blue" />
              Campus roadmap
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6">
            <div
              role="group"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1"
              aria-label="Explore upcoming Campus HQ features"
            >
            {upcomingFeatures.map(({ Icon, title, description, preview }, index) => (
              <button
                key={title}
                type="button"
                aria-pressed={activeFeatureIndex === index}
                aria-controls="campus-feature-preview"
                onClick={() => setActiveFeatureIndex(index)}
                className={`flex min-w-0 items-start gap-4 rounded border-2 border-border-dark p-4 text-left shadow-[3px_3px_0px_#000000] transition-colors sm:p-5 ${
                  activeFeatureIndex === index
                    ? "bg-brand-lime"
                    : "bg-surface-canvas hover:bg-brand-lime/50"
                }`}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded border-2 border-border-dark bg-surface-canvas text-ink">
                  <Icon size={21} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-label-mono-sm text-[10px] text-on-surface-variant">
                      0{index + 1}
                    </span>
                    <span className="font-headline-ui-sm text-base font-bold text-ink">
                      {title}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-xs leading-relaxed text-on-surface-variant sm:text-sm">
                    {description}
                  </span>
                  <span className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded border border-brand-blue/30 bg-brand-blue-light px-2 py-1 font-label-mono-bold text-[9px] uppercase tracking-wide text-brand-blue">
                      Coming soon
                    </span>
                    <span className="text-[11px] font-semibold text-on-surface-variant">
                      {preview}
                    </span>
                  </span>
                </span>
              </button>
            ))}
            </div>

            <div
              id="campus-feature-preview"
              aria-live="polite"
              className="flex min-h-full flex-col rounded border-2 border-border-dark bg-ink p-5 text-white shadow-[5px_5px_0px_#000000] sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-label-mono-bold text-[10px] uppercase tracking-widest text-brand-lime">
                    Campus HQ · Feature lab
                  </p>
                  <h3 className="mt-2 font-headline-ui-sm text-xl font-extrabold sm:text-2xl">
                    {activeFeature.title}
                  </h3>
                </div>
                <span className="shrink-0 rounded border border-white/30 px-2.5 py-1 font-label-mono-bold text-[9px] uppercase tracking-wide text-white/80">
                  Concept only
                </span>
              </div>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
                A glimpse of how campus life could look when these tools arrive.
              </p>

              <div className="mt-6 flex-1 rounded border-2 border-white/20 bg-surface-canvas p-4 text-ink sm:p-5">
                {activeFeatureIndex === 0 ? (
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-label-mono-bold text-[10px] uppercase tracking-widest text-on-surface-variant">
                          Your campus XP
                        </p>
                        <p className="mt-1 font-headline-ui-sm text-3xl font-extrabold">
                          420 <span className="text-sm font-bold">XP</span>
                        </p>
                      </div>
                      <span className="rounded border-2 border-border-dark bg-brand-lime px-2.5 py-1 font-label-mono-bold text-[10px] uppercase">
                        Level 03
                      </span>
                    </div>
                    <div className="mt-4 h-3 overflow-hidden rounded-full border border-border-dark bg-surface-container-low">
                      <div className="h-full w-2/3 bg-brand-blue" />
                    </div>
                    <p className="mt-1.5 text-right text-[10px] font-semibold text-on-surface-variant">
                      80 XP to your next level
                    </p>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {[
                        ["Shared a project update", "+20 XP"],
                        ["Helped a campus builder", "+35 XP"],
                      ].map(([activity, points]) => (
                        <div
                          key={activity}
                          className="flex items-center justify-between gap-2 rounded border border-border-dark/15 bg-surface-container-low px-3 py-2.5"
                        >
                          <span className="text-xs font-semibold">{activity}</span>
                          <span className="shrink-0 font-label-mono-bold text-[10px] text-brand-blue">
                            {points}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : activeFeatureIndex === 1 ? (
                  <div>
                    <p className="font-label-mono-bold text-[10px] uppercase tracking-widest text-on-surface-variant">
                      This week · Your campus board
                    </p>
                    <div className="mt-4 space-y-2">
                      {[
                        ["01", "Team Pixel", "890 XP"],
                        ["02", "You", "760 XP"],
                        ["03", "Team Forge", "625 XP"],
                      ].map(([rank, name, points]) => (
                        <div
                          key={rank}
                          className={`flex items-center gap-3 rounded border px-3 py-3 ${
                            name === "You"
                              ? "border-border-dark bg-brand-lime"
                              : "border-border-dark/15 bg-surface-container-low"
                          }`}
                        >
                          <span className="font-label-mono-bold text-xs text-brand-blue">
                            {rank}
                          </span>
                          <span className="flex-1 text-sm font-bold">{name}</span>
                          <span className="font-label-mono-sm text-[10px] text-on-surface-variant">
                            {points}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-[10px] leading-relaxed text-on-surface-variant">
                      A playful snapshot celebrating collaboration and progress.
                    </p>
                  </div>
                ) : activeFeatureIndex === 2 ? (
                  <div>
                    <div className="flex items-center justify-between border-b border-border-dark/15 pb-3">
                      <div>
                        <p className="font-label-mono-bold text-[10px] uppercase tracking-widest text-on-surface-variant">
                          Campus chat
                        </p>
                        <p className="mt-1 text-sm font-bold"># project-builders</p>
                      </div>
                      <MessageCircle size={20} aria-hidden="true" />
                    </div>
                    <div className="mt-4 space-y-3">
                      <div className="max-w-[90%] rounded border border-border-dark/15 bg-surface-container-low px-3 py-2.5">
                        <p className="text-[10px] font-bold text-brand-blue">Mira · 10:24</p>
                        <p className="mt-1 text-xs leading-relaxed">
                          Anyone up for building a campus events app this weekend?
                        </p>
                      </div>
                      <div className="ml-auto max-w-[90%] rounded border-2 border-border-dark bg-brand-lime px-3 py-2.5">
                        <p className="text-[10px] font-bold">You · 10:26</p>
                        <p className="mt-1 text-xs leading-relaxed">
                          I&apos;m in! I can take on the design.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded border-2 border-border-dark bg-brand-lime px-2.5 py-1 font-label-mono-bold text-[9px] uppercase tracking-wide">
                        Campus challenge
                      </span>
                      <span className="font-label-mono-bold text-[10px] text-on-surface-variant">
                        OPEN BRIEF
                      </span>
                    </div>
                    <h4 className="mt-5 max-w-md font-headline-ui-sm text-xl font-extrabold leading-snug">
                      Make campus life a little easier.
                    </h4>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-on-surface-variant">
                      Pair up, pick one everyday campus problem, and prototype a
                      solution together.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-dark/15 pt-4">
                      <div className="flex -space-x-2" aria-label="Example builder team">
                        {["A", "M", "R"].map((initial) => (
                          <span
                            key={initial}
                            className="flex size-8 items-center justify-center rounded-full border-2 border-surface-canvas bg-brand-blue font-label-mono-bold text-[10px] text-white"
                          >
                            {initial}
                          </span>
                        ))}
                      </div>
                      <span className="font-label-mono-bold text-[10px] uppercase tracking-wide text-brand-blue">
                        Find a crew · Make a thing
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/70">
                Ideas in progress, shaped by the community. Explore the concepts
                above—your campus is where they start.
              </p>
            </div>
          </div>

          <div className="mt-space-xl flex flex-col gap-4 rounded border-2 border-border-dark bg-surface-canvas p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="font-headline-ui-sm text-base font-bold text-ink sm:text-lg">
                Your campus story starts with a place to build together.
              </p>
              <p className="mt-1 text-sm text-on-surface-variant">
                Find your college in the directory and see what&apos;s ahead.
              </p>
            </div>
            <a
              href="#discover"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded border-2 border-border-dark bg-brand-lime px-5 py-3 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[3px_3px_0px_#000000] transition-colors hover:bg-brand-blue hover:text-white"
            >
              Find your campus
            </a>
          </div>
        </div>
      </section>

      <section
        id="discover"
        className="scroll-mt-28 bg-surface-canvas px-gutter py-space-2xl md:py-space-3xl"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-space-lg max-w-2xl">
            <p className="font-label-mono-bold text-xs uppercase tracking-widest text-brand-blue">
              Find your college
            </p>
            <h2 className="mt-2 font-headline-ui-lg text-2xl font-extrabold text-ink sm:text-3xl">
              Discover Campus HQs
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant sm:text-base">
              Search the college directory by campus name, city, district, or
              AISHE code. Directory results don&apos;t indicate an active HQ or
              membership.
            </p>
          </div>

          <label
            htmlFor="campus-search"
            className="mb-2 block font-label-mono-bold text-xs uppercase tracking-wide text-ink"
          >
            Search colleges
          </label>
          <input
            id="campus-search"
            type="search"
            value={query}
            onChange={(event) => {
              const value = event.target.value;
              setQuery(value);
              setResults([]);
              setLoading(value.trim().length >= 2);
              setError(null);
            }}
            autoComplete="off"
            placeholder="Start typing a college name..."
            className="min-h-12 w-full rounded border-2 border-border-dark bg-surface px-4 py-3 text-sm text-ink outline-none placeholder:text-on-surface-variant focus:ring-2 focus:ring-brand-blue sm:max-w-2xl"
          />

          <div className="mt-5" aria-live="polite">
            {query.trim().length < 2 ? (
              <p className="text-sm text-on-surface-variant">
                Enter at least two characters to search the college directory.
              </p>
            ) : loading ? (
              <p className="text-sm text-on-surface-variant" role="status">
                Searching colleges...
              </p>
            ) : error ? (
              <p className="text-sm text-red-700" role="alert">
                {error}
              </p>
            ) : results.length === 0 ? (
              <p className="text-sm text-on-surface-variant">
                No matching colleges found. Check the spelling or try a city or
                AISHE code.
              </p>
            ) : (
              <>
                <h3 className="mb-3 font-label-mono-bold text-xs uppercase tracking-wide text-ink">
                  Directory results
                </h3>
                <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {results.map((college) => (
                    <li
                      key={college.aisheCode}
                      className="rounded border-2 border-border-dark bg-surface p-4 sm:p-5"
                    >
                      <h4 className="font-headline-ui-sm text-base font-bold leading-snug text-ink">
                        {college.name}
                      </h4>
                      <p className="mt-2 text-sm text-on-surface-variant">
                        {[college.city || college.district, college.state]
                          .filter(Boolean)
                          .join(", ") || "Location not listed"}
                      </p>
                      <p className="mt-2 font-label-mono-sm text-[11px] text-on-surface-variant">
                        AISHE: {college.aisheCode}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-on-surface-variant">
                  Want to change the campus on your profile?{" "}
                  <Link
                    href={profileHref}
                    className="font-semibold text-brand-blue underline underline-offset-2"
                  >
                    Manage your campus details
                  </Link>
                  .
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
