import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { JamView } from "@/models/jam";

function formatJamDate(date: string, time: string | null) {
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
  const timeLabel = time ? new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(`2000-01-01T${time}:00`)) : null;
  return timeLabel ? `${dateLabel} · ${timeLabel}` : dateLabel;
}

export default function WorkshopSprintsList({ jams }: { jams: JamView[] }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-gutter py-20" id="upcoming-sprints">
      <div className="flex flex-col gap-space-md pb-space-xl md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-mono-bold text-xs uppercase tracking-widest text-brand-blue">
            [ 01 // SCHEDULE ]
          </span>
          <h2 className="font-headline-ui-lg text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Upcoming Jams
          </h2>
        </div>
        <span className="font-label-mono-bold text-xs uppercase tracking-wide text-on-surface-variant">
          LIVE ON DISCORD · ZERO SYLLABUS · 100% FREE
        </span>
      </div>

      {jams.length === 0 ? (
        <p className="border-y border-border-dark py-8 text-sm text-on-surface-variant">
          New jams are being planned. Check back soon.
        </p>
      ) : (
        <div className="flex w-full flex-col border-t-[1.5px] border-border-dark">
          {jams.map((jam) => (
            <Link
              key={jam._id}
              href={`/jams/${jam.slug}`}
              className="group grid w-full grid-cols-1 items-center gap-space-sm border-b-[1.5px] border-border-dark px-space-md py-space-lg transition-colors hover:bg-brand-lime md:grid-cols-12 md:gap-space-md"
            >
              <span className="font-label-mono-bold text-xs uppercase text-on-surface-variant group-hover:text-ink md:col-span-2">
                {jam.status === "open" && jam.date
                  ? formatJamDate(jam.date, jam.time)
                  : "COMING SOON"}
              </span>
              <span className="font-headline-ui-sm text-base font-bold text-ink sm:text-lg md:col-span-6">
                {jam.title}
              </span>
              <span className="flex items-center md:col-span-2">
                <span className="rounded-sm border-2 border-border-dark bg-surface-canvas px-2.5 py-1 font-label-mono-bold text-[11px] uppercase text-ink">
                  {jam.categoryTag}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-label-mono-bold text-xs uppercase text-ink transition-transform group-hover:translate-x-1 md:col-span-2 md:justify-end">
                <span>View Jam</span>
                <ArrowUpRight size={16} strokeWidth={2} />
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
