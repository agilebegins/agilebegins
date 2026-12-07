import { ExternalLink } from "lucide-react";

export default function Leadership() {
  return (
    <section className="w-full bg-ink text-white px-gutter py-space-3xl border-b-2 border-border-dark" id="leadership-initiative">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-2xl">
        <div className="text-center flex flex-col items-center">
          <span className="font-label-mono-bold text-xs text-brand-lime uppercase tracking-widest mb-2">
            CONTRIBUTION &amp; LEADERSHIP
          </span>
          <h2 className="font-headline-editorial-lg text-4xl sm:text-5xl text-white italic">
            Step up, teach &amp; lead
          </h2>
          <p className="font-body-md text-surface-container-high max-w-xl mx-auto mt-2">
            The fastest way to master software engineering is to teach it. AgileBegins is 100% student-led.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {/* Opportunity 1 */}
          <div className="bg-surface-canvas text-ink p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#D6FF00] flex flex-col justify-between hover:bg-brand-lime transition-colors group">
            <div>
              <div className="font-display-hero text-3xl text-brand-blue group-hover:text-ink leading-none mb-3">
                01
              </div>
              <h3 className="font-headline-ui-sm text-base font-bold uppercase mb-2">
                Lead a Tech Talk
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant group-hover:text-ink">
                Share a 30-minute practical session on something you recently mastered: Docker, SQLite, or React
                hooks.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between font-label-mono-bold text-[11px] uppercase">
              <span>SUBMIT TALK</span>
              <ExternalLink size={16} strokeWidth={2} />
            </div>
          </div>
          {/* Opportunity 2 */}
          <div className="bg-surface-canvas text-ink p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#2F1BFF] flex flex-col justify-between hover:bg-brand-blue-light transition-colors group">
            <div>
              <div className="font-display-hero text-3xl text-brand-blue group-hover:text-ink leading-none mb-3">
                02
              </div>
              <h3 className="font-headline-ui-sm text-base font-bold uppercase mb-2">
                Publish Guides
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant group-hover:text-ink">
                Spent hours debugging a weird bug? Turn that friction into a reusable Markdown cheat sheet for the
                community wiki.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between font-label-mono-bold text-[11px] uppercase">
              <span>CONTRIBUTE DOCS</span>
              <ExternalLink size={16} strokeWidth={2} />
            </div>
          </div>
          {/* Opportunity 3 */}
          <div className="bg-surface-canvas text-ink p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#D6FF00] flex flex-col justify-between hover:bg-brand-lime transition-colors group">
            <div>
              <div className="font-display-hero text-3xl text-brand-blue group-hover:text-ink leading-none mb-3">
                03
              </div>
              <h3 className="font-headline-ui-sm text-base font-bold uppercase mb-2">
                Lead Campus Chapter
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant group-hover:text-ink">
                Form an autonomous maker chapter at your university. We provide chapter starter kits, branding, and
                speaker networks.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between font-label-mono-bold text-[11px] uppercase">
              <span>START CHAPTER</span>
              <ExternalLink size={16} strokeWidth={2} />
            </div>
          </div>
          {/* Opportunity 4 */}
          <div className="bg-surface-canvas text-ink p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#2F1BFF] flex flex-col justify-between hover:bg-brand-blue-light transition-colors group">
            <div>
              <div className="font-display-hero text-3xl text-brand-blue group-hover:text-ink leading-none mb-3">
                04
              </div>
              <h3 className="font-headline-ui-sm text-base font-bold uppercase mb-2">
                Open Source Tools
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant group-hover:text-ink">
                Contribute pull requests to AgileBegins software tools or incubate your team&apos;s open product in our
                GitHub org.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-border-dark flex items-center justify-between font-label-mono-bold text-[11px] uppercase">
              <span>VIEW GITHUB</span>
              <ExternalLink size={16} strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
