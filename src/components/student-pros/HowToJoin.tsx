import { MessageCircle, User, Building, Users } from "lucide-react";

export default function HowToJoin() {
  return (
    <section className="w-full px-gutter py-space-3xl bg-surface-container-low border-b-2 border-border-dark relative" id="how-to-join">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div>
            <span className="font-label-mono-bold text-xs text-brand-blue uppercase tracking-widest block mb-2">
              STEP-BY-STEP ONBOARDING
            </span>
            <h2 className="font-headline-editorial-lg text-4xl sm:text-5xl text-ink italic">
              How to join the movement
            </h2>
          </div>
          <div className="font-label-mono-sm text-xs text-on-surface-variant max-w-xs uppercase">
            Zero sign-up fees. We operate entirely on curiosity, peer reciprocity, and building in public.
          </div>
        </div>
        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {/* Step 1 */}
          <div className="group relative bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all flex flex-col justify-between">
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-space-md border-b-2 border-border-dark pb-3">
                <span className="font-display-hero text-3xl text-ink">01</span>
                <span className="bg-brand-lime px-2.5 py-0.5 rounded border border-border-dark font-label-mono-bold text-[11px] uppercase text-ink">
                  STAGE 01
                </span>
              </div>
              <h3 className="font-headline-ui-lg text-lg text-ink font-bold uppercase mb-2">
                Join Community Chat
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Hop into our Discord &amp; Slack. This is where live code chats, real-time debugging, workshop
                streams, and daily build logs happen.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between text-on-surface-variant group-hover:text-ink font-label-mono-bold text-[11px]">
              <span className="text-brand-blue">#WELCOME-LOBBY</span>
              <MessageCircle size={18} strokeWidth={2} />
            </div>
          </div>
          {/* Step 2 */}
          <div className="group relative bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all flex flex-col justify-between">
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-space-md border-b-2 border-border-dark pb-3">
                <span className="font-display-hero text-3xl text-brand-blue">02</span>
                <span className="bg-brand-blue text-white px-2.5 py-0.5 rounded border border-border-dark font-label-mono-bold text-[11px] uppercase">
                  STAGE 02
                </span>
              </div>
              <h3 className="font-headline-ui-lg text-lg text-ink font-bold uppercase mb-2">
                Introduce Yourself
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Tell us your campus, your favorite tech stack (or what you want to learn), and what you dream of
                shipping. No prior portfolio required.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between text-on-surface-variant group-hover:text-ink font-label-mono-bold text-[11px]">
              <span className="text-brand-blue">#INTRODUCTIONS</span>
              <User size={18} strokeWidth={2} />
            </div>
          </div>
          {/* Step 3 */}
          <div className="group relative bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all flex flex-col justify-between">
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-space-md border-b-2 border-border-dark pb-3">
                <span className="font-display-hero text-3xl text-ink">03</span>
                <span className="bg-brand-lime px-2.5 py-0.5 rounded border border-border-dark font-label-mono-bold text-[11px] uppercase text-ink">
                  STAGE 03
                </span>
              </div>
              <h3 className="font-headline-ui-lg text-lg text-ink font-bold uppercase mb-2">
                Find Campus HQ&apos;s
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Sync up with builders studying on your campus. Discover local study circles, hackathon squads, and
                campus library co-working jams.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between text-on-surface-variant group-hover:text-ink font-label-mono-bold text-[11px]">
              <span className="text-brand-blue">#CAMPUS-NODES</span>
              <Building size={18} strokeWidth={2} />
            </div>
          </div>
          {/* Step 4 */}
          <div className="group relative bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all flex flex-col justify-between">
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-space-md border-b-2 border-border-dark pb-3">
                <span className="font-display-hero text-3xl text-brand-blue">04</span>
                <span className="bg-brand-blue text-white px-2.5 py-0.5 rounded border border-border-dark font-label-mono-bold text-[11px] uppercase">
                  STAGE 04
                </span>
              </div>
              <h3 className="font-headline-ui-lg text-lg text-ink font-bold uppercase mb-2">
                Pick A Learning Track
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Select your focus track: beginner web fundamentals, API integration, Rust systems, or ML model
                deployment. Jump into live voice rooms.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between text-on-surface-variant group-hover:text-ink font-label-mono-bold text-[11px]">
              <span className="text-brand-blue">#LEARNING-CIRCLES</span>
              <Users size={18} strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
