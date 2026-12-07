import { ArrowDown, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden px-gutter py-space-3xl border-b-2 border-border-dark">
      {/* Dot grid ambient background */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#000000 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Top badges */}
        <div className="flex items-center gap-space-sm mb-space-lg flex-wrap justify-center">
          <span className="inline-block bg-brand-lime text-ink font-label-mono-bold text-xs px-3 py-1 rounded shadow-[3px_3px_0px_#000000] border-2 border-border-dark uppercase rotate-[-2deg]">
            STUDENT PLAYBOOK • 2026
          </span>
          <span className="inline-block bg-brand-blue text-white font-label-mono-bold text-xs px-3 py-1 rounded shadow-[3px_3px_0px_#000000] border-2 border-border-dark uppercase rotate-[2deg]">
            100% FREE &amp; OPEN SOURCE
          </span>
        </div>
        {/* Headline display */}
        <div className="relative w-full max-w-4xl my-space-sm flex flex-col items-center">
          <h1 className="font-display-hero text-6xl sm:text-8xl md:text-9xl text-ink uppercase tracking-tight leading-none text-center select-none flex flex-col items-center">
            <span className="tracking-tight">FOR</span>
            <span className="flex items-center gap-2 -my-2 sm:-my-4">
              <span className="text-white drop-shadow-[5px_5px_0px_#000000] [-webkit-text-stroke:2.5px_#000000]">
                STUDENTS
              </span>
            </span>
          </h1>
        </div>
        {/* Editorial subhead */}
        <p className="font-headline-editorial-italic text-2xl sm:text-3xl text-ink max-w-2xl mx-auto mt-space-md mb-space-sm italic">
          Everything you need to know about joining AgileBegins, building alongside peers, and shipping working software.
        </p>
        <p className="font-label-mono-sm text-xs text-on-surface-variant max-w-xl mx-auto uppercase tracking-wider mb-space-xl">
          Zero tuition • Zero corporate gatekeeping • Powered by student builders across 14 campuses
        </p>
        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-space-md">
          <a
            className="inline-flex items-center justify-center gap-2 bg-brand-lime text-ink font-label-mono-bold text-sm px-8 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-brand-blue hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#000000] transition-all uppercase"
            href="#how-to-join"
          >
            <span>Get Started</span>
            <ArrowDown size={20} strokeWidth={2} />
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 bg-surface-canvas text-ink font-label-mono-bold text-sm px-8 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-surface-container-high hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#000000] transition-all uppercase"
            href="#workshops-guide"
          >
            <span>Workshop Playbook</span>
            <Terminal size={20} strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
