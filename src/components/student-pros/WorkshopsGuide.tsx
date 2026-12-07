export default function WorkshopsGuide() {
  return (
    <section className="w-full px-gutter py-space-3xl bg-surface relative" id="workshops-guide">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-2xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="bg-brand-lime px-2 py-0.5 rounded border border-border-dark font-label-mono-bold text-xs uppercase text-ink block w-fit mb-2">
              TACTICAL WORKSHOP EXECUTION
            </span>
            <h2 className="font-headline-editorial-lg text-4xl sm:text-5xl text-ink">
              Workshop participation playbook
            </h2>
          </div>
          <span className="font-label-mono-sm text-xs text-on-surface-variant uppercase">
            NO BORING LECTURES. SHIP CODE TOGETHER.
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Left preview card */}
          <div className="lg:col-span-5 bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[6px_6px_0px_#000000] flex flex-col gap-space-md">
            <div className="flex items-center justify-between border-b-2 border-border-dark pb-3">
              <span className="bg-brand-blue text-white font-label-mono-bold text-xs px-2.5 py-0.5 rounded border border-border-dark uppercase">
                LIVE DEMO LAB
              </span>
              <span className="font-label-mono-bold text-xs uppercase text-brand-blue">CODE_ALONG</span>
            </div>
            <div className="w-full h-64 rounded border-2 border-border-dark overflow-hidden relative">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfRPBs-gNDD9mnT4CBBLbni4DveopRcmjA058Iz7AEMnDhiwmmsRidrw47JqkohOCIqUI8jkbREaaNpDx7LGXY1499uDQBYIAQkLFbsfE6Pt5klSp-rMJGAeLaieU_IZmTyXnNBXgqBhGmmEfIBhunFtWEmGx_GwqONGFvyafYOlJR1AIG_Ed5lYp959pILQo0jV3OVCe_qgVTXLNFw678dHcqVW2poBJBZiRy1q8"
                alt="Engineering students collaborating with laptops, microcontrollers and dual monitors at coding workshop"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-ink/90 text-white p-2 rounded border border-white/20 flex items-center justify-between font-label-mono-sm text-[11px]">
                <span>SANDBOX ENVIRONMENT</span>
                <span className="text-brand-lime font-bold">240+ BUILDERS ACTIVE</span>
              </div>
            </div>
            <div>
              <h4 className="font-headline-ui-lg text-lg font-bold text-ink mb-1">
                The 45-Minute Shipping Rule
              </h4>
              <p className="font-body-md text-sm text-on-surface-variant">
                We strictly avoid passive slides. You open VS Code alongside the presenter, troubleshoot errors in
                live threads, and deploy a working demo before the call ends.
              </p>
            </div>
          </div>
          {/* Right 4 execution steps */}
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <div className="bg-surface-canvas p-5 sm:p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex gap-4 items-start hover:bg-surface-container-low transition-colors">
              <span className="w-10 h-10 rounded bg-brand-lime border-2 border-border-dark flex items-center justify-center font-display-hero text-xl text-ink shrink-0">
                01
              </span>
              <div>
                <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-1">
                  RSVP Via Discord Announcements
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant">
                  Upcoming sessions are posted weekly. One click on the announcement RSVP syncs calendar alerts and
                  provides pre-read materials.
                </p>
              </div>
            </div>
            <div className="bg-surface-canvas p-5 sm:p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex gap-4 items-start hover:bg-surface-container-low transition-colors">
              <span className="w-10 h-10 rounded bg-brand-blue text-white border-2 border-border-dark flex items-center justify-center font-display-hero text-xl shrink-0">
                02
              </span>
              <div>
                <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-1">
                  Environment Setup Before Session
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant">
                  We share zero-friction setup scripts and starter templates 24h prior so no one wastes workshop time
                  installing tools or resolving path issues.
                </p>
              </div>
            </div>
            <div className="bg-surface-canvas p-5 sm:p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex gap-4 items-start hover:bg-surface-container-low transition-colors">
              <span className="w-10 h-10 rounded bg-brand-lime border-2 border-border-dark flex items-center justify-center font-display-hero text-xl text-ink shrink-0">
                03
              </span>
              <div>
                <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-1">
                  Live Audio Debug &amp; Code Along
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant">
                  Hit an error? Paste your stack trace into the thread where student volunteers unblock you
                  instantly. At the end, paste your live URL.
                </p>
              </div>
            </div>
            <div className="bg-surface-canvas p-5 sm:p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex gap-4 items-start hover:bg-surface-container-low transition-colors">
              <span className="w-10 h-10 rounded bg-brand-blue-light text-brand-blue border-2 border-border-dark flex items-center justify-center font-display-hero text-xl shrink-0">
                04
              </span>
              <div>
                <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-1">
                  Permanent Public Knowledge Base
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant">
                  Missed the live broadcast? Every recording, presentation slide deck, and starter repository is
                  permanently indexed on our GitHub org.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
