import { Terminal, Users, Headset, Megaphone } from "lucide-react";

export default function StudentBenefits() {
  return (
    <section className="w-full px-gutter py-space-3xl bg-surface border-b-2 border-border-dark" id="student-benefits">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div>
            <span className="font-label-mono-bold text-xs text-brand-blue uppercase tracking-widest block mb-2">
              TANGIBLE ADVANTAGES
            </span>
            <h2 className="font-headline-editorial-lg text-4xl sm:text-5xl text-ink">
              Why students stay &amp; build here
            </h2>
          </div>
          <div className="font-label-mono-sm text-xs text-on-surface-variant max-w-xs uppercase">
            No meaningless certificates. Real GitHub commits, deployable web apps, and lifelong peer allies.
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {/* Card 1 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-10 h-10 rounded bg-brand-lime border-2 border-border-dark flex items-center justify-center font-bold text-ink mb-3">
                <Terminal size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Real Git Workflows
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Master branching, pull requests, automated CI/CD, and environment configuration that employers
                actually care about.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-border-dark font-label-mono-bold text-[10px] text-brand-blue uppercase">
              100% GITHUB PROVABLE
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-10 h-10 rounded bg-brand-blue-light border-2 border-border-dark flex items-center justify-center font-bold text-brand-blue mb-3">
                <Users size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Multi-Campus Network
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Collaborate with passionate students beyond your university bubble. Your project teammate today is
                your referral tomorrow.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-border-dark font-label-mono-bold text-[10px] text-brand-blue uppercase">
              14 CAMPUSES REACH
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-10 h-10 rounded bg-brand-lime border-2 border-border-dark flex items-center justify-center font-bold text-ink mb-3">
                <Headset size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Rapid Unblocking
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Don&apos;t spend whole nights stuck on environment bugs. Post in community debug threads to get unstuck
                in minutes.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-border-dark font-label-mono-bold text-[10px] text-brand-blue uppercase">
              FAST DEBUG CYCLES
            </div>
          </div>
          {/* Card 4 */}
          <div className="bg-surface-canvas p-6 rounded border-2 border-border-dark shadow-[4px_4px_0px_#000000] flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-10 h-10 rounded bg-brand-blue text-white border-2 border-border-dark flex items-center justify-center font-bold mb-3">
                <Megaphone size={20} strokeWidth={2} />
              </div>
              <h3 className="font-headline-ui-lg text-base font-bold text-ink uppercase mb-2">
                Technical Leadership
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Gain experience leading workshops, running study circles, and organizing student hackathons on your
                resume.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-border-dark font-label-mono-bold text-[10px] text-brand-blue uppercase">
              RECRUITER RECOGNIZED
            </div>
          </div>
        </div>
        {/* Testimonial Quote Banner */}
        <div className="bg-surface-canvas p-8 rounded border-2 border-border-dark shadow-[6px_6px_0px_#000000] flex flex-col md:flex-row items-center gap-space-lg">
          <div className="w-16 h-16 rounded border-2 border-border-dark bg-brand-lime flex items-center justify-center text-ink font-display-hero text-2xl shrink-0 shadow-[2px_2px_0px_#000000]">
            JS
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-headline-editorial-italic text-xl sm:text-2xl text-ink leading-relaxed">
              “In college classes, we mostly wrote theoretical pseudocode on paper. Through AgileBegins, I co-built a
              full-stack event app with two students from another college. That project directly landed my first
              software engineering internship.”
            </p>
            <div className="flex items-center gap-2 font-label-mono-bold text-xs uppercase">
              <span className="text-brand-blue">JULIA S.</span>
              <span className="text-on-surface-variant">• 3RD YEAR CS • STATE POLY CHAPTER LEAD</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
