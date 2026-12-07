export default function LeaderboardList() {
  return (
    <section className="w-full bg-surface-canvas px-gutter pt-space-lg pb-space-2xl">
      <div className="max-w-6xl mx-auto flex flex-col gap-space-md">
        {/* Vertically Stacked Rows */}
        <div className="flex flex-col gap-3">
          {/* Row #04 */}
          <div className="w-full bg-surface border-2 border-border-dark p-4 rounded shadow-[3px_3px_0px_#000000] hover:bg-brand-lime/20 transition-all grid grid-cols-1 md:grid-cols-12 items-center gap-4">
            <div className="md:col-span-1 flex items-center">
              <div className="w-12 h-12 bg-surface-canvas border-2 border-border-dark rounded flex items-center justify-center font-label-mono-bold text-base text-ink shadow-[2px_2px_0px_#000000]">
                #04
              </div>
            </div>
            <div className="md:col-span-4 min-w-0">
              <h3 className="font-headline-ui-sm text-base font-bold text-ink truncate leading-tight">
                TKM College of Engineering
              </h3>
              <p className="font-label-mono-sm text-xs text-on-surface-variant mt-0.5">
                Kollam, Kerala • Node ID: TKM-KL02
              </p>
            </div>
            <div className="md:col-span-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-blue text-white border border-border-dark flex items-center justify-center font-display-hero text-sm shrink-0">
                R
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline-ui-sm text-sm font-bold text-ink leading-none">
                  Rohit S.
                </span>
                <span className="font-label-mono-sm text-[10px] text-brand-blue uppercase font-bold mt-0.5">
                  Campus Lead
                </span>
              </div>
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <span className="font-label-mono-bold text-sm text-ink block font-bold">
                78 Members
              </span>
              <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase">
                Active Repos: 14
              </span>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <a className="inline-flex items-center justify-center bg-brand-lime text-ink font-label-mono-bold text-xs px-4 py-2 rounded border-2 border-border-dark shadow-[2px_2px_0px_#000000] hover:bg-brand-blue hover:text-white uppercase transition-all" href="#">
                Join Group
              </a>
            </div>
          </div>
          {/* PART2_ROWS */}
          {/* Row #05 */}
          <div className="w-full bg-surface border-2 border-border-dark p-4 rounded shadow-[3px_3px_0px_#000000] hover:bg-brand-lime/20 transition-all grid grid-cols-1 md:grid-cols-12 items-center gap-4">
            <div className="md:col-span-1 flex items-center">
              <div className="w-12 h-12 bg-surface-canvas border-2 border-border-dark rounded flex items-center justify-center font-label-mono-bold text-base text-ink shadow-[2px_2px_0px_#000000]">
                #05
              </div>
            </div>
            <div className="md:col-span-4 min-w-0">
              <h3 className="font-headline-ui-sm text-base font-bold text-ink truncate leading-tight">
                Government Model Engineering College
              </h3>
              <p className="font-label-mono-sm text-xs text-on-surface-variant mt-0.5">
                Thrikkakara, Kochi • Node ID: GMEC-EK07
              </p>
            </div>
            <div className="md:col-span-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-lime text-ink border border-border-dark flex items-center justify-center font-display-hero text-sm shrink-0">
                A
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline-ui-sm text-sm font-bold text-ink leading-none">
                  Ananya P.
                </span>
                <span className="font-label-mono-sm text-[10px] text-brand-blue uppercase font-bold mt-0.5">
                  Campus Lead
                </span>
              </div>
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <span className="font-label-mono-bold text-sm text-ink block font-bold">
                64 Members
              </span>
              <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase">
                Active Repos: 11
              </span>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <a className="inline-flex items-center justify-center bg-brand-lime text-ink font-label-mono-bold text-xs px-4 py-2 rounded border-2 border-border-dark shadow-[2px_2px_0px_#000000] hover:bg-brand-blue hover:text-white uppercase transition-all" href="#">
                Join Group
              </a>
            </div>
          </div>
          {/* Row #06 */}
          <div className="w-full bg-surface border-2 border-border-dark p-4 rounded shadow-[3px_3px_0px_#000000] hover:bg-brand-lime/20 transition-all grid grid-cols-1 md:grid-cols-12 items-center gap-4">
            <div className="md:col-span-1 flex items-center">
              <div className="w-12 h-12 bg-surface-canvas border-2 border-border-dark rounded flex items-center justify-center font-label-mono-bold text-base text-ink shadow-[2px_2px_0px_#000000]">
                #06
              </div>
            </div>
            <div className="md:col-span-4 min-w-0">
              <h3 className="font-headline-ui-sm text-base font-bold text-ink truncate leading-tight">
                NSS College of Engineering
              </h3>
              <p className="font-label-mono-sm text-xs text-on-surface-variant mt-0.5">
                Palakkad, Kerala • Node ID: NSS-PK09
              </p>
            </div>
            <div className="md:col-span-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-blue-light text-ink border border-border-dark flex items-center justify-center font-display-hero text-sm shrink-0">
                S
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline-ui-sm text-sm font-bold text-ink leading-none">
                  Siddharth V.
                </span>
                <span className="font-label-mono-sm text-[10px] text-brand-blue uppercase font-bold mt-0.5">
                  Campus Lead
                </span>
              </div>
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <span className="font-label-mono-bold text-sm text-ink block font-bold">
                52 Members
              </span>
              <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase">
                Active Repos: 09
              </span>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <a className="inline-flex items-center justify-center bg-brand-lime text-ink font-label-mono-bold text-xs px-4 py-2 rounded border-2 border-border-dark shadow-[2px_2px_0px_#000000] hover:bg-brand-blue hover:text-white uppercase transition-all" href="#">
                Join Group
              </a>
            </div>
          </div>
          {/* PART3_ROWS */}
          {/* Row #07 */}
          <div className="w-full bg-surface border-2 border-border-dark p-4 rounded shadow-[3px_3px_0px_#000000] hover:bg-brand-lime/20 transition-all grid grid-cols-1 md:grid-cols-12 items-center gap-4">
            <div className="md:col-span-1 flex items-center">
              <div className="w-12 h-12 bg-surface-canvas border-2 border-border-dark rounded flex items-center justify-center font-label-mono-bold text-base text-ink shadow-[2px_2px_0px_#000000]">
                #07
              </div>
            </div>
            <div className="md:col-span-4 min-w-0">
              <h3 className="font-headline-ui-sm text-base font-bold text-ink truncate leading-tight">
                Mar Athanasius College of Engineering
              </h3>
              <p className="font-label-mono-sm text-xs text-on-surface-variant mt-0.5">
                Kothamangalam, Ernakulam • Node ID: MACE-EK03
              </p>
            </div>
            <div className="md:col-span-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-blue-light text-ink border border-border-dark flex items-center justify-center font-display-hero text-sm shrink-0">
                K
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline-ui-sm text-sm font-bold text-ink leading-none">
                  Kevin T.
                </span>
                <span className="font-label-mono-sm text-[10px] text-brand-blue uppercase font-bold mt-0.5">
                  Campus Lead
                </span>
              </div>
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <span className="font-label-mono-bold text-sm text-ink block font-bold">
                41 Members
              </span>
              <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase">
                Active Repos: 07
              </span>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <a className="inline-flex items-center justify-center bg-brand-lime text-ink font-label-mono-bold text-xs px-4 py-2 rounded border-2 border-border-dark shadow-[2px_2px_0px_#000000] hover:bg-brand-blue hover:text-white uppercase transition-all" href="#">
                Join Group
              </a>
            </div>
          </div>
          {/* Row #08 */}
          <div className="w-full bg-surface border-2 border-border-dark p-4 rounded shadow-[3px_3px_0px_#000000] hover:bg-brand-lime/20 transition-all grid grid-cols-1 md:grid-cols-12 items-center gap-4">
            <div className="md:col-span-1 flex items-center">
              <div className="w-12 h-12 bg-surface-canvas border-2 border-border-dark rounded flex items-center justify-center font-label-mono-bold text-base text-ink shadow-[2px_2px_0px_#000000]">
                #08
              </div>
            </div>
            <div className="md:col-span-4 min-w-0">
              <h3 className="font-headline-ui-sm text-base font-bold text-ink truncate leading-tight">
                Sree Chitra Thirunal College of Engineering
              </h3>
              <p className="font-label-mono-sm text-xs text-on-surface-variant mt-0.5">
                Trivandrum, KL • Node ID: SCT-TVM12
              </p>
            </div>
            <div className="md:col-span-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-blue text-white border border-border-dark flex items-center justify-center font-display-hero text-sm shrink-0">
                S
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline-ui-sm text-sm font-bold text-ink leading-none">
                  Sneha B.
                </span>
                <span className="font-label-mono-sm text-[10px] text-brand-blue uppercase font-bold mt-0.5">
                  Campus Lead
                </span>
              </div>
            </div>
            <div className="md:col-span-2 text-left md:text-right">
              <span className="font-label-mono-bold text-sm text-ink block font-bold">
                35 Members
              </span>
              <span className="font-label-mono-sm text-[10px] text-on-surface-variant uppercase">
                Active Repos: 05
              </span>
            </div>
            <div className="md:col-span-2 flex justify-start md:justify-end">
              <a className="inline-flex items-center justify-center bg-brand-lime text-ink font-label-mono-bold text-xs px-4 py-2 rounded border-2 border-border-dark shadow-[2px_2px_0px_#000000] hover:bg-brand-blue hover:text-white uppercase transition-all" href="#">
                Join Group
              </a>
            </div>
          </div>
          {/* PART4_VIEWALL */}
          <div className="flex justify-center pt-2">
            <a className="inline-flex items-center gap-2 bg-surface border-2 border-border-dark px-6 py-3 rounded font-label-mono-bold text-xs text-ink uppercase shadow-[3px_3px_0px_#000000] hover:bg-brand-lime/40 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#000000] transition-all" href="#">
              <span>VIEW ALL 28 CAMPUS NODES</span>
              <span className="font-bold">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


