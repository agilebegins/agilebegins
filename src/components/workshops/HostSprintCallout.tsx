import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/**
 * Host a Jam callout — centered minimalist banner.
 *
 * TODO: connect backend — link "Propose a Jam" to a lightweight proposal form
 * or Discord thread / Google Form so there is zero heavy backend overhead initially.
 */
export default function HostSprintCallout() {
  return (
    <section className="w-full bg-surface-canvas border-t-2 border-border-dark py-space-3xl px-gutter">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center gap-space-md">
        <span className="font-label-mono-bold text-xs text-brand-blue uppercase tracking-widest">
          [ PEER-LED // CAMPUS HQS ]
        </span>
        <h2 className="font-display-hero text-4xl sm:text-5xl lg:text-6xl text-ink uppercase tracking-tight leading-none">
          SHIPPED SOMETHING REAL? LEAD A SESSION.
        </h2>
        <p className="font-body-md text-base text-on-surface-variant max-w-lg">
          No fancy title or slide deck needed. If you’ve built something cool,
          run a live session at your Campus HQ.
        </p>
        <Link
          href="#"
          className="mt-space-xs inline-flex items-center justify-center gap-2 bg-brand-lime text-ink font-label-mono-bold text-sm px-8 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-brand-blue hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000] transition-all uppercase"
        >
          <span>Propose a Jam</span>
          <ArrowUpRight size={20} strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
