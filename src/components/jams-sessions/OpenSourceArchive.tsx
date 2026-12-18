import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ArchiveItem = {
  tag: string;
  title: string;
  cta: string;
  href: string;
};

/**
 * Open-source archive — dark ink contrast band for lightweight session notes,
 * playbooks, and starter kits (no heavy per-workshop repo maintenance).
 *
 * TODO: connect backend — replace static `archiveItems` with data from
 * `GET /api/workshops/archive` or a simple markdown/JSON config.
 */
const archiveItems: ArchiveItem[] = [
  {
    tag: "JAM #001 // NOTES",
    title: "What I Wish I Knew in 2nd Year",
    cta: "Read Notes",
    href: "#",
  },
  {
    tag: "PLAYBOOK // DOCS",
    title: "Zero-Fluff Git & First Open Source PR",
    cta: "Open Docs",
    href: "#",
  },
  {
    tag: "CAMPUS HQ // KIT",
    title: "How to Run a Peer Jam at Your College",
    cta: "View Kit",
    href: "#",
  },
];

export default function OpenSourceArchive() {
  return (
    <section
      className="w-full bg-ink text-white border-y-2 border-border-dark py-space-3xl"
      id="open-source-archive"
    >
      <div className="w-full max-w-7xl mx-auto px-gutter grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-center">
        {/* Left Editorial Heading */}
        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <span className="font-label-mono-bold text-xs text-brand-lime uppercase tracking-widest">
            [ 02 // OPEN ARCHIVE ]
          </span>
                    <h2 className="font-headline-ui-lg text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white">
            Jam Notes &amp; Playbooks
          </h2>

          <p className="font-body-md text-body-md text-surface-container-high max-w-md">
            Missed a session? Grab raw takeaways, open-source playbooks, and
            starter guides built by students across our campus HQs.
          </p>
        </div>

        {/* Right Compact Archive Links */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-white/20 border-y border-white/20">
          {archiveItems.map((item) => (
            <div
              key={item.title}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md py-space-lg"
            >
              <div className="flex flex-col gap-1">
                <span className="font-label-mono-bold text-[11px] text-brand-lime uppercase tracking-wider">
                  {item.tag}
                </span>
                <span className="font-headline-ui-sm text-headline-ui-sm text-white">
                  {item.title}
                </span>
              </div>
              <Link
                href={item.href}
                className="self-start sm:self-center shrink-0 inline-flex items-center justify-center gap-1.5 bg-brand-lime text-ink font-label-mono-bold text-xs px-5 py-2.5 rounded border-2 border-border-dark shadow-[3px_3px_0px_#000000] hover:bg-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000000] transition-all uppercase"
              >
                <span>{item.cta}</span>
                <ArrowUpRight size={16} strokeWidth={2} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
