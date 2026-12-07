import { Code, ThumbsUp, Users, Coffee } from "lucide-react";

export default function PeerChannels() {
  return (
    <section className="w-full px-gutter py-space-3xl bg-surface-container-low border-b-2 border-border-dark" id="peer-channels">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div>
            <span className="font-label-mono-bold text-xs text-brand-blue uppercase tracking-widest block mb-2">
              AUTHENTIC COMMUNITY
            </span>
            <h2 className="font-headline-editorial-lg text-4xl sm:text-5xl text-ink italic">
              How to connect with fellow builders
            </h2>
          </div>
          <p className="font-label-mono-sm text-xs text-on-surface-variant max-w-sm uppercase">
            No forced corporate networking. Connect around open code, mutual bug hunts, and campus hack nights.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {/* Card 1 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all">
            <div>
              <div className="w-10 h-10 rounded bg-brand-blue-light text-brand-blue border-2 border-border-dark flex items-center justify-center mb-4">
                <Code size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Track Channels
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Dedicated spaces for Web, Mobile, Systems/Rust, and ML. Share code commits and ask granular
                architectural questions.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t-2 border-border-dark flex gap-1 font-label-mono-bold text-[10px] uppercase text-brand-blue">
              <span>#web-dev</span>
              <span>#ml-lab</span>
              <span>#rust-gang</span>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all">
            <div>
              <div className="w-10 h-10 rounded bg-brand-lime text-ink border-2 border-border-dark flex items-center justify-center mb-4">
                <ThumbsUp size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Showcase &amp; Review
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Share half-baked weekend experiments without judgment. Get constructive peer feedback on your UI,
                CLI, or API schema.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t-2 border-border-dark flex gap-1 font-label-mono-bold text-[10px] uppercase text-ink">
              <span>#show-and-tell</span>
              <span>#code-review</span>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all">
            <div>
              <div className="w-10 h-10 rounded bg-brand-blue text-white border-2 border-border-dark flex items-center justify-center mb-4">
                <Users size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Hackathon Squads
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Never join a competition alone. Form cross-college teams for national hackathons and open-source
                grant bounties.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t-2 border-border-dark flex gap-1 font-label-mono-bold text-[10px] uppercase text-brand-blue">
              <span>#hack-matching</span>
              <span>#squad-up</span>
            </div>
          </div>
          {/* Card 4 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] transition-all">
            <div>
              <div className="w-10 h-10 rounded bg-brand-lime text-ink border-2 border-border-dark flex items-center justify-center mb-4">
                <Coffee size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Campus Meetups
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Move connections from Discord to reality. Meet up at campus libraries for co-working sprints and
                whiteboard prep.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t-2 border-border-dark flex gap-1 font-label-mono-bold text-[10px] uppercase text-ink">
              <span>#irl-meetups</span>
              <span>#campus-life</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
