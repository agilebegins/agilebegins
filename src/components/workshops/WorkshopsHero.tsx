import Link from "next/link";
import { ArrowDown, ArrowUpRight, Zap } from "lucide-react";
import type { JamView } from "@/models/jam";

/**
 * Workshops hero section.
 * Matches the homepage hero typography and uses the next database-backed jam
 * as its optional floating event card.
 */
export default function WorkshopsHero({ featuredJam }: { featuredJam?: JamView }) {
  const featuredDate =
    featuredJam?.status === "open" && featuredJam.date && featuredJam.time
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(
        new Date(
          `${featuredJam.date}T${featuredJam.time ?? "00:00"}:00`
        )
      )
    : null;

  return (
    <section className="relative w-full overflow-hidden px-gutter pb-space-3xl pt-space-xl bg-surface">
      {/* Ambient dots grid (matches Hero.tsx) */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#000000 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Top sticker chip index */}
        <div className="flex items-center gap-space-sm mb-space-lg flex-wrap justify-center">
          <span className="inline-block bg-brand-lime text-ink font-label-mono-bold text-xs px-3 py-1 rounded shadow-[3px_3px_0px_#000000] border-2 border-border-dark uppercase rotate-[-2deg]">
            PEER JAMS • 2026
          </span>
          <span className="inline-block bg-brand-blue text-white font-label-mono-bold text-xs px-3 py-1 rounded shadow-[3px_3px_0px_#000000] border-2 border-border-dark uppercase rotate-[2deg]">
            100% FREE &amp; ZERO SYLLABUS
          </span>
        </div>

        <div className="relative w-full max-w-5xl my-space-sm flex flex-col items-center">
          {/* Static Floating Right Stamp: Upcoming Jam tilted at 8deg (no hover movement) */}
          {featuredJam ? (
            <Link
              href={`/jams/${featuredJam.slug}`}
              aria-label={`View ${featuredJam.heading}`}
              className="absolute -right-6 top-6 z-20 hidden w-64 rotate-[8deg] rounded border-2 border-border-dark bg-surface-canvas p-4 text-left shadow-[4px_4px_0px_#000000] xl:block"
            >
              <div className="mb-2 flex items-center justify-between border-b-2 border-border-dark pb-2">
                <span className="font-label-mono-bold text-xs uppercase text-brand-blue">
                  Next jam
                </span>
                <Zap size={16} strokeWidth={2} className="text-ink" />
              </div>
              <p className="font-headline-ui-sm text-sm font-bold leading-tight text-ink">
                {featuredJam.heading}
              </p>
              <p className="mt-1 font-label-mono-sm text-[11px] text-on-surface-variant">
                {featuredDate ?? "COMING SOON"} · {featuredJam.venue}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="inline-block rounded border border-border-dark bg-brand-lime px-2 py-0.5 font-label-mono-bold text-[10px] uppercase text-ink">
                  {featuredJam.category}
                </span>
                <span className="font-label-mono-bold text-[10px] uppercase text-ink underline">
                  Details →
                </span>
              </div>
            </Link>
          ) : null}

          {/* Hero headline — left-aligned lines centered as a block */}
          <h1 className="font-display-hero text-6xl sm:text-8xl md:text-9xl text-ink tracking-tight leading-none text-left select-none inline-flex flex-col items-start">
            <span className="flex items-center gap-3 sm:gap-5">
              <span className="tracking-tight">JAMS</span>
              <span className="inline-flex items-center justify-center font-yesteryear text-5xl sm:text-7xl md:text-8xl text-brand-blue px-3 py-0.5 bg-brand-blue-light rounded border-2 border-border-dark shadow-[3px_3px_0px_#000000] -rotate-3">
                &amp;
              </span>
            </span>
            <span className="-mt-1 sm:-mt-3 text-white drop-shadow-[4px_4px_0px_#000000] [-webkit-text-stroke:2.5px_#000000]">
              SESSIONS
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="font-body-lg text-base sm:text-lg text-ink max-w-2xl mx-auto mt-space-md mb-space-sm font-medium">
          Hands-on build sprints, live debugging, and real project drops led by
          OGs who actually ship—without the boring lecture fluff.
        </p>

        {/* Micro badge */}
        <p className="font-label-mono-sm text-xs text-on-surface-variant max-w-xl mx-auto uppercase tracking-wide">
          ZERO BORING LECTURES • ZERO PAPER CERTIFICATES • POWERED BY STUDENT BUILDERS.
        </p>

        {/* CTA cluster — exact button font & styling from Hero.tsx */}
        <div className="flex flex-wrap items-center justify-center gap-space-md mt-space-xl">
          <Link
            href="#upcoming-sprints"
            className="inline-flex items-center justify-center gap-2 bg-brand-lime text-ink font-label-mono-bold text-sm px-8 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-brand-blue hover:text-surface-canvas hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000] transition-all uppercase"
          >
            <span>Pull Up To A Jam</span>
            <ArrowDown size={20} strokeWidth={2} />
          </Link>
          <Link
            href="#open-source-archive"
            className="inline-flex items-center justify-center gap-2 bg-surface-canvas text-ink font-label-mono-bold text-sm px-8 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-surface-container-high hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000] transition-all uppercase"
          >
            <span>Explore Past Drops</span>
            <ArrowUpRight size={20} strokeWidth={2} />
          </Link>
        </div>

        {/* Mobile/Tablet fallback for the 8deg card below CTAs */}
        {featuredJam ? (
          <Link
            href={`/jams/${featuredJam.slug}`}
            className="mt-space-2xl w-full max-w-xs rotate-[8deg] rounded border-2 border-border-dark bg-surface-canvas p-4 text-left shadow-[4px_4px_0px_#000000] xl:hidden"
          >
            <div className="mb-2 flex items-center justify-between border-b-2 border-border-dark pb-2">
              <span className="font-label-mono-bold text-xs uppercase text-brand-blue">
                Next jam
              </span>
              <Zap size={16} strokeWidth={2} className="text-ink" />
            </div>
            <p className="font-headline-ui-sm text-sm font-bold leading-tight text-ink">
              {featuredJam.heading}
            </p>
            <p className="mt-1 font-label-mono-sm text-[11px] text-on-surface-variant">
              {featuredDate ?? "COMING SOON"} · {featuredJam.venue}
            </p>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="inline-block rounded border border-border-dark bg-brand-lime px-2 py-0.5 font-label-mono-bold text-[10px] uppercase text-ink">
                {featuredJam.category}
              </span>
              <span className="font-label-mono-bold text-[10px] uppercase text-ink underline">
                Details →
              </span>
            </div>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
