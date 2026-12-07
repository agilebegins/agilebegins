export default function EditorialBanner() {
  return (
    <section className="w-full bg-surface-canvas border-b-2 border-border-dark px-gutter py-space-2xl md:py-space-3xl">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
        {/* Category Badges */}
        <div className="flex flex-wrap items-center gap-space-xs md:gap-space-sm">
          <span className="inline-flex items-center px-3 py-1 bg-brand-lime text-ink border-2 border-border-dark font-label-mono-bold text-[11px] shadow-[2px_2px_0px_#000000] uppercase rotate-[-1deg]">
            [CAMPUS_LEAGUE_STANDINGS]
          </span>
          <span className="inline-flex items-center px-3 py-1 bg-surface text-ink border-2 border-border-dark font-label-mono-bold text-[11px] shadow-[2px_2px_0px_#000000] uppercase rotate-[1deg]">
            [PODIUM LEADERBOARD]
          </span>
          <span className="inline-flex items-center px-3 py-1 bg-surface-container-high text-ink border-2 border-border-dark font-label-mono-bold text-[11px] shadow-[2px_2px_0px_#000000] uppercase">
            [VERIFIED ACTIVE HUBS: 28]
          </span>
        </div>
        {/* Monumental Typography */}
        <div className="flex flex-col gap-space-xs mt-space-sm">
          <h1 className="font-display-hero text-4xl sm:text-5xl md:text-6xl text-ink uppercase tracking-tight leading-tight flex flex-wrap items-center gap-x-3">
            <span>COLLEGE CHAPTERS</span>
            <span className="text-brand-blue">LEADERBOARD</span>
          </h1>
          <p className="font-headline-editorial-italic text-xl sm:text-2xl text-on-surface-variant max-w-4xl italic mt-space-sm">
            &ldquo;Peer-led maker squads advancing agile development, live production coding, and rapid collaborative building across Kerala technical institutions.&rdquo;
          </p>
        </div>
        {/* Metric Micro Ticker */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md pt-space-md">
          <div className="p-space-md bg-surface border-2 border-border-dark shadow-[3px_3px_0px_#000000]">
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase block">
              COLLEGE NODES
            </span>
            <span className="font-display-hero text-4xl text-ink">28</span>
          </div>
          <div className="p-space-md bg-surface border-2 border-border-dark shadow-[3px_3px_0px_#000000]">
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase block">
              ACTIVE BUILDERS
            </span>
            <span className="font-display-hero text-4xl text-brand-blue">1,240+</span>
          </div>
          <div className="p-space-md bg-surface border-2 border-border-dark shadow-[3px_3px_0px_#000000]">
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase block">
              WEEKLY COMMITS
            </span>
            <span className="font-display-hero text-4xl text-ink">4.8K</span>
          </div>
          <div className="p-space-md bg-brand-lime/40 border-2 border-border-dark shadow-[3px_3px_0px_#000000]">
            <span className="font-label-mono-sm text-[10px] text-ink uppercase block">
              CYCLE STATUS
            </span>
            <span className="font-display-hero text-2xl text-ink uppercase leading-none block mt-2">
              SEASON 04 ACTIVE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
