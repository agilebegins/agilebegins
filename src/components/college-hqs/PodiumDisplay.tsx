export default function PodiumDisplay() {
  return (
    <section className="w-full bg-surface-container-low border-b-2 border-border-dark px-gutter relative overflow-hidden pb-space-lg pt-space-3xl">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Stage Header Tag */}
        <div className="text-center mb-space-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-blue text-white border-2 border-border-dark font-label-mono-bold text-xs uppercase shadow-[3px_3px_0px_#000000]">
            <span className="w-2 h-2 rounded-full bg-brand-lime"></span>
            OFFICIAL TOP THREE HUBS // REPO ACTIVITY &amp; SPRINT VELOCITY
          </div>
        </div>
        {/* 3-Position Cylindrical Podium Layout */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 items-end justify-center pt-6 max-w-5xl">
          {/* Position 2 (rendered first on mobile via order-2 md:order-1) */}
          <div className="order-2 md:order-1 flex flex-col items-center group">
            <div className="flex flex-col items-center mb-3 transition-transform duration-300 group-hover:-translate-y-2">
              <span className="text-3xl leading-none select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
                👑
              </span>
              <div className="mt-1 w-12 h-12 rounded-full bg-[#E2E8F0] border-2 border-border-dark flex items-center justify-center font-display-hero text-2xl text-ink shadow-[3px_3px_0px_#000000]">
                2
              </div>
            </div>
            <div className="w-full bg-[#E2E8F0] border-2 border-border-dark shadow-[6px_6px_0px_#000000] p-5 flex flex-col justify-between h-72 rounded text-center">
              <div className="flex flex-col items-center">
                <span className="px-2 py-0.5 bg-surface text-ink border border-border-dark font-label-mono-bold text-[10px] uppercase rounded mb-2">
                  2ND RUNNER-UP
                </span>
                <h3 className="font-headline-ui-lg text-lg text-ink font-extrabold leading-snug">
                  Government Engineering College, Barton Hill
                </h3>
                <span className="font-label-mono-sm text-xs text-on-surface-variant mt-1">
                  Trivandrum, KL
                </span>
              </div>
              <div className="bg-surface/90 border border-border-dark p-2.5 rounded shadow-[2px_2px_0px_#000000] mt-auto text-left">
                <div className="flex items-center justify-between font-label-mono-bold text-xs text-ink">
                  <span>MEMBERS:</span>
                  <span className="text-brand-blue font-bold">118 REGISTERED</span>
                </div>
                <div className="flex items-center justify-between font-label-mono-sm text-[11px] text-on-surface-variant mt-1 pt-1 border-t border-border-dark/20">
                  <span>LEAD:</span>
                  <span className="font-semibold text-ink">Devika M.</span>
                </div>
              </div>
            </div>
          </div>
          {/* PART2_PODIUM */}
          {/* Position 1 (League Champion - centered, lifted) */}
          <div className="order-1 md:order-2 flex flex-col items-center group -mt-4 md:-mt-8">
            <div className="flex flex-col items-center mb-3 transition-transform duration-300 group-hover:-translate-y-2">
              <span className="text-4xl leading-none select-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">
                👑
              </span>
              <div className="mt-1 w-16 h-16 rounded-full bg-brand-lime border-2 border-border-dark flex items-center justify-center font-display-hero text-3xl text-ink shadow-[4px_4px_0px_#000000]">
                1
              </div>
            </div>
            <div className="w-full bg-[#FEF08A] border-2 border-border-dark shadow-[8px_8px_0px_#000000] p-6 flex flex-col justify-between h-96 rounded text-center">
              <div className="flex flex-col items-center">
                <div className="inline-block px-3 py-0.5 bg-brand-blue text-white border border-border-dark font-label-mono-bold text-[10px] uppercase rounded-full mb-3 shadow-[2px_2px_0px_#000000]">
                  ✦ LEAGUE CHAMPION #01 ✦
                </div>
                <h3 className="font-headline-ui-lg text-xl sm:text-2xl text-ink font-extrabold leading-snug">
                  College of Engineering Trivandrum (CET)
                </h3>
                <span className="font-label-mono-bold text-xs text-ink/80 mt-1 uppercase tracking-wide">
                  Trivandrum, Kerala
                </span>
              </div>
              <div className="bg-surface border-2 border-border-dark p-3.5 rounded shadow-[3px_3px_0px_#000000] mt-auto text-left">
                <div className="flex items-center justify-between font-label-mono-bold text-sm text-ink">
                  <span>SQUAD STRENGTH:</span>
                  <span className="text-brand-blue font-extrabold">142 MEMBERS</span>
                </div>
                <div className="flex items-center justify-between font-label-mono-sm text-xs text-on-surface-variant mt-1.5 pt-1.5 border-t border-border-dark/20">
                  <span className="uppercase">CAMPUS LEAD:</span>
                  <span className="font-bold text-ink">Arjun R.</span>
                </div>
              </div>
            </div>
          </div>
          {/* Position 3 */}
          <div className="order-3 flex flex-col items-center group">
            <div className="flex flex-col items-center mb-3 transition-transform duration-300 group-hover:-translate-y-2">
              <span className="text-3xl leading-none select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
                👑
              </span>
              <div className="mt-1 w-12 h-12 rounded-full bg-[#FED7AA] border-2 border-border-dark flex items-center justify-center font-display-hero text-2xl text-ink shadow-[3px_3px_0px_#000000]">
                3
              </div>
            </div>
            <div className="w-full bg-[#FED7AA] border-2 border-border-dark shadow-[6px_6px_0px_#000000] p-5 flex flex-col justify-between h-64 rounded text-center">
              <div className="flex flex-col items-center">
                <span className="px-2 py-0.5 bg-surface text-ink border border-border-dark font-label-mono-bold text-[10px] uppercase rounded mb-2">
                  3RD RUNNER-UP
                </span>
                <h3 className="font-headline-ui-lg text-lg text-ink font-extrabold leading-snug">
                  Model Engineering College (MEC)
                </h3>
                <span className="font-label-mono-sm text-xs text-on-surface-variant mt-1">
                  Kochi, Kerala
                </span>
              </div>
              <div className="bg-surface/90 border border-border-dark p-2.5 rounded shadow-[2px_2px_0px_#000000] mt-auto text-left">
                <div className="flex items-center justify-between font-label-mono-bold text-xs text-ink">
                  <span>MEMBERS:</span>
                  <span className="text-brand-blue font-bold">96 REGISTERED</span>
                </div>
                <div className="flex items-center justify-between font-label-mono-sm text-[11px] text-on-surface-variant mt-1 pt-1 border-t border-border-dark/20">
                  <span>LEAD:</span>
                  <span className="font-semibold text-ink">Nihal K.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

