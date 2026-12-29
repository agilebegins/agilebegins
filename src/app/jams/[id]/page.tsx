import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import JamRegistrationForm from "@/components/jams-sessions/JamRegistrationForm";
import { getSessionUser } from "@/middlewares/auth";
import { isEmailVerified } from "@/models/user";
import { jamRepository } from "@/repositories/jamRepository";
import { jamRegistrationRepository } from "@/repositories/jamRegistrationRepository";

type JamPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: JamPageProps): Promise<Metadata> {
  const { id: identifier } = await params;
  const jam = await jamRepository.findPublicByIdentifier(identifier);
  return jam
    ? { title: jam.title, description: jam.tagline || jam.description }
    : { title: "Jam not found" };
}

export default async function JamDetailsPage({ params }: JamPageProps) {
  const { id: identifier } = await params;
  const jam = await jamRepository.findPublicByIdentifier(identifier);
  if (!jam) notFound();
  const user = await getSessionUser();
  const alreadyRegistered = user
    ? Boolean(
        await jamRegistrationRepository.findByUserAndJam(
          user._id,
          jam._id
        )
      )
    : false;
  const dateIsConfirmed = jam.status === "open" && Boolean(jam.date);
  const eventDate = dateIsConfirmed && jam.date
    ? new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date(`${jam.date}T00:00:00`))
    : "Coming soon";
  const eventTime = dateIsConfirmed && jam.time
    ? new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(`2000-01-01T${jam.time}:00`))
    : "To be announced";
  const ctaText = jam.ctaText || (jam.date ? "JOIN THIS JAM" : "NOTIFY ME");

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-[#eef4ff] via-[#fbfcff] to-[#f3f0ff] px-gutter pb-space-3xl pt-[6.5rem]">
        <article className="mx-auto w-full max-w-7xl">
          <Link
            href="/jams-sessions#upcoming-sprints"
            className="font-label-mono-bold text-xs uppercase tracking-wide text-[#536181] underline decoration-[#9aa8ca] underline-offset-4 transition hover:text-brand-blue"
          >
            ← All jams
          </Link>
          <section
            className={`mt-7 grid items-center gap-10 ${
              jam.codeSnippet ? "lg:grid-cols-2" : "max-w-4xl"
            } rounded-[2px] border border-white/90 bg-white/65 p-5 shadow-[2px_2px_0_#000000] backdrop-blur-sm sm:p-8`}
          >
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="inline-flex rounded-[2px] border border-[#d9e3a4] bg-[#eef5c9] px-3 py-1 font-label-mono-bold text-[11px] uppercase tracking-wide text-[#39451a]">
                  {jam.categoryTag}
                </span>
                {jam.skillLevelBadge && (
                  <span className="inline-flex rounded-[2px] border border-[#d7deed] bg-[#f7f8fc] px-3 py-1 font-label-mono-bold text-[10px] uppercase tracking-wide text-[#536181]">
                    {jam.skillLevelBadge}
                  </span>
                )}
              </div>
              <h1 className="font-display-hero text-4xl uppercase leading-tight tracking-wide text-ink sm:text-6xl">
                {jam.title}
              </h1>
              {jam.tagline && (
                <p className="mt-5 max-w-2xl text-lg leading-8 text-on-surface-variant sm:text-xl">
                  {jam.tagline}
                </p>
              )}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {jam.ctaLink ? (
                  <Link
                    href={jam.ctaLink}
                    className="inline-flex rounded-[2px] border-2 border-border-dark bg-brand-lime px-6 py-3 font-label-mono-bold text-sm uppercase tracking-wide text-ink shadow-[2px_2px_0_#000000] transition hover:shadow-[1px_1px_0_#000000]"
                  >
                    {ctaText}
                  </Link>
                ) : user ? (
                  <JamRegistrationForm
                    jamSlug={jam.slug}
                    ctaText={ctaText}
                    verified={isEmailVerified(user)}
                    alreadyRegistered={alreadyRegistered}
                  />
                ) : (
                  <div>
                    <p className="mb-3 text-sm text-on-surface-variant">
                      Sign in to continue.
                    </p>
                    <Link
                      href={`/login?next=${encodeURIComponent(`/jams/${jam.slug}`)}`}
                      className="inline-flex rounded-[2px] border-2 border-border-dark bg-brand-lime px-6 py-3 font-label-mono-bold text-sm uppercase tracking-wide text-ink shadow-[2px_2px_0_#000000] transition hover:shadow-[1px_1px_0_#000000]"
                    >
                      {ctaText}
                    </Link>
                  </div>
                )}
                {jam.attendeeCountText && (
                  <span className="rounded-[2px] border border-[#d7deed] bg-white/80 px-3 py-2 font-label-mono-bold text-xs uppercase tracking-wide text-[#536181]">
                    {jam.attendeeCountText}
                  </span>
                )}
              </div>
            </div>
            {jam.codeSnippet && (
              <div className="overflow-hidden rounded-[2px] border border-[#cfd7e8] bg-[#252a3b] text-white shadow-[2px_2px_0_#000000]">
                <div className="border-b border-[#cfd7e8] bg-gradient-to-r from-[#eef4ff] to-[#f3f0ff] px-4 py-3 font-label-mono-bold text-xs text-[#3d4968]">
                  {jam.codeSnippet.headerText}
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-xs leading-7 sm:text-sm">
                  <code>{jam.codeSnippet.lines.join("\n")}</code>
                </pre>
              </div>
            )}
          </section>

          {jam.imageUrl && (
            <Image
              src={jam.imageUrl}
              alt=""
              width={1200}
              height={675}
              unoptimized
              className="mt-8 max-h-[28rem] w-full rounded-[2px] border border-[#d7deed] object-cover shadow-[2px_2px_0_#000000]"
            />
          )}

          <section className="mt-10 rounded-[2px]  p-5 backdrop-blur-sm sm:p-7">
            <h2 className="font-display-hero text-2xl uppercase tracking-wide text-[#29334d] sm:text-3xl">
              About this jam
            </h2>
            <p className="mt-4 max-w-2xl whitespace-pre-line text-base leading-7 text-on-surface-variant">
              {jam.description}
            </p>
          </section>

          {jam.roadmap.length > 0 && (
            <section className="mt-10 p-5">
              <h2 className="font-display-hero text-2xl uppercase tracking-wide text-[#29334d] sm:text-3xl">
                What you&apos;ll do
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {jam.roadmap.map((step, index) => (
                  <article
                    key={`${step.stepNumber}-${step.title}`}
                    className="rounded-[2px] border border-[#d7deed] bg-white/85 p-5 shadow-[2px_2px_0_#000000] transition-colors hover:border-[#bfcbe0]"
                  >
                    <p className="inline-flex rounded-[2px] bg-[#eef1fb] px-2.5 py-1 font-label-mono-bold text-xs text-[#59698e]">
                      {step.stepNumber || String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-headline-ui-sm text-lg font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {jam.takeaways.length > 0 && (
            <section className="mt-10 rounded-[2px] border border-[#d7deed] bg-white/75 p-5 shadow-[2px_2px_0_#000000] backdrop-blur-sm sm:p-6">
              <h2 className="font-display-hero text-2xl uppercase tracking-wide text-[#29334d] sm:text-3xl">
                What you&apos;ll walk away with
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {jam.takeaways.map((takeaway, index) => (
                  <li key={`${index}-${takeaway}`} className="flex gap-3 text-sm leading-6 text-ink">
                    <span aria-hidden="true" className="font-label-mono-bold text-[#7185b3]">✓</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10 rounded-[2px] border border-[#d7deed] bg-white/75 p-5 shadow-[2px_2px_0_#000000] backdrop-blur-sm sm:p-6">
            <h2 className="font-label-mono-bold text-sm uppercase tracking-wide text-[#29334d]">
              Jam details
            </h2>
            <dl className="mt-4 grid gap-5 border-t border-[#e0e5f0] pt-5 sm:grid-cols-2">
              <Detail label="Date" value={eventDate} />
              <Detail label="Time" value={eventTime} />
              <Detail label="Venue" value={jam.venue} />
              <Detail label="Discord access" value={jam.discordAccess} />
            </dl>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-label-mono-bold text-[11px] uppercase tracking-wide text-[#64708c]">
        {label}
      </dt>
      <dd className="mt-1 font-semibold text-[#29334d]">{value}</dd>
    </div>
  );
}
