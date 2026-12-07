import { FileCheck2, ShieldCheck, Rocket } from "lucide-react";

export default function OnboardingProtocol() {
  return (
    <section className="w-full bg-surface-container border-t-2 border-border-dark px-gutter py-space-3xl">
      <div className="max-w-6xl mx-auto">
        <div className="w-full bg-surface-canvas border-2 border-border-dark p-6 sm:p-10 md:p-12 rounded shadow-[8px_8px_0px_#000000] relative overflow-hidden">
          {/* Decorative Badge Stamp */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 rotate-3 hidden sm:block">
            <div className="bg-brand-blue text-white border-2 border-border-dark px-3 py-1 font-label-mono-bold text-xs shadow-[2px_2px_0px_#000000] uppercase">
              1 COLLEGE • 1 VERIFIED HUB
            </div>
          </div>

          <div className="max-w-3xl">
            <span className="font-label-mono-bold text-xs text-brand-blue uppercase tracking-widest block mb-2">
              [CAMPUS REGISTRATION // SIMPLE &amp; VERIFIED]
            </span>
            <h2 className="font-headline-ui-lg text-2xl sm:text-4xl font-extrabold text-ink uppercase leading-tight">
              DON&apos;T SEE YOUR COLLEGE ON THE LEADERBOARD?
            </h2>
            <p className="font-body-md text-base sm:text-lg text-on-surface-variant mt-3 max-w-2xl">
              Register your campus directly on our website in minutes. Every college gets one official,
              student-led hub—no duplicate chapters, no messy setup.
            </p>
          </div>

          {/* 3-Step Guide Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md my-space-xl">
            {/* Step 01 */}
            <div className="bg-surface border-2 border-border-dark p-5 rounded shadow-[4px_4px_0px_#000000] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-label-mono-bold text-xs bg-brand-lime px-2 py-0.5 border border-border-dark text-ink uppercase font-bold">
                    STEP 01
                  </span>
                  <FileCheck2 size={20} strokeWidth={2} />
                </div>
                <h3 className="font-headline-ui-sm text-base font-extrabold text-ink uppercase">
                  CHECK &amp; APPLY ONLINE
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Search your college in our registration form. If it isn&apos;t listed yet, submit your basic
                  details along with 2 co-leads from your campus.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-dark/20 font-label-mono-sm text-[10px] text-ink uppercase">
                Requirement: 3 Student Founders
              </div>
            </div>

            {/* Step 02 */}
            <div className="bg-surface border-2 border-border-dark p-5 rounded shadow-[4px_4px_0px_#000000] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-label-mono-bold text-xs bg-brand-lime px-2 py-0.5 border border-border-dark text-ink uppercase font-bold">
                    STEP 02
                  </span>
                  <ShieldCheck size={20} strokeWidth={2} />
                </div>
                <h3 className="font-headline-ui-sm text-base font-extrabold text-ink uppercase">
                  VERIFY CAMPUS ID
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Confirm with your official college email domain or student ID card. Once approved, your
                  college is locked to one official hub so duplicates can&apos;t be created.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-dark/20 font-label-mono-sm text-[10px] text-ink uppercase">
                Protection: 1 Hub Per College
              </div>
            </div>

            {/* Step 03 */}
            <div className="bg-surface border-2 border-border-dark p-5 rounded shadow-[4px_4px_0px_#000000] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-label-mono-bold text-xs bg-surface-container-high text-ink px-2 py-0.5 border border-border-dark uppercase font-bold">
                    STEP 03
                  </span>
                  <Rocket size={20} strokeWidth={2} />
                </div>
                <h3 className="font-headline-ui-sm text-base font-extrabold text-ink uppercase">
                  GO LIVE &amp; RUN JAMS
                </h3>
                <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Your college goes live on the directory immediately. Other students from your campus can now
                  join your hub and start logging sessions.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-dark/20 font-label-mono-sm text-[10px] text-ink uppercase">
                Status: Live On Leaderboard
              </div>
            </div>
          </div>

          {/* Action Trigger Neo-Brutalist Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-md border-t-2 border-border-dark">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-brand-lime border border-border-dark"></span>
              <span className="font-label-mono-sm text-xs text-on-surface-variant uppercase">
                100% FREE • OFFICIAL CAMPUS DIRECTORY • NO DUPLICATE CHAPTERS
              </span>
            </div>
            <a
              className="inline-flex items-center justify-center gap-2 bg-brand-lime text-ink font-label-mono-bold text-sm px-8 py-3.5 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:bg-brand-blue hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000] transition-all uppercase tracking-wider"
              href="/register-campus"
            >
              <span>REGISTER YOUR COLLEGE</span>
              <span className="text-base font-bold">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
