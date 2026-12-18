import { ArrowRight, Calendar } from "lucide-react";

export default function FinalCta() {
  return (
    <section className="w-full px-gutter py-space-3xl bg-surface-container relative">
      <div className="max-w-5xl mx-auto bg-brand-blue text-white p-8 sm:p-14 rounded border-2 border-border-dark shadow-[6px_6px_0px_#000000] flex flex-col md:flex-row items-center justify-between gap-space-xl relative overflow-hidden">
        <div className="flex flex-col gap-space-sm max-w-xl text-left relative z-10">
          <div className="inline-flex items-center gap-2">
            <span className="w-3 h-3 bg-brand-lime border border-border-dark"></span>
            <span className="font-label-mono-bold text-xs uppercase tracking-wider text-brand-lime">
              READY TO SHIP REAL CODE?
            </span>
          </div>
          <h2 className="font-display-hero text-4xl sm:text-6xl uppercase tracking-tight text-white leading-none">
            BUILD WITH FELLOW STUDENTS
          </h2>
          <p className="font-body-md text-surface-container-high text-base">
            Say goodbye to lonely tutorial hell. Join hundreds of student engineers shipping real software every
            week.
          </p>
        </div>
        <div className="flex flex-col gap-3 w-full md:w-auto shrink-0 relative z-10">
          <a
            className="inline-flex items-center justify-center gap-2 bg-brand-lime text-ink font-label-mono-bold text-xs px-6 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-white transition-all uppercase"
            href="https://discord.gg/MBEkgk7Kp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>JOIN DISCORD COMMUNITY</span>
            <ArrowRight size={18} strokeWidth={2} />
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 bg-surface-canvas text-ink font-label-mono-bold text-xs px-6 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-surface-container-high transition-all uppercase"
            href="#workshops-guide"
          >
            <span>BROWSE WORKSHOPS</span>
            <Calendar size={18} strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
