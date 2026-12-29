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
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: JamPageProps): Promise<Metadata> {
  const { slug } = await params;
  const jam = await jamRepository.findBySlug(slug);
  return jam
    ? { title: jam.heading, description: jam.description }
    : { title: "Jam not found" };
}

export default async function JamDetailsPage({ params }: JamPageProps) {
  const { slug } = await params;
  const jam = await jamRepository.findBySlug(slug);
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

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-surface px-gutter pb-space-3xl pt-[6.5rem]">
        <article className="mx-auto w-full max-w-4xl">
          <Link
            href="/jams-sessions#upcoming-sprints"
            className="font-label-mono-bold text-xs uppercase tracking-wide text-brand-blue underline"
          >
            ← All jams
          </Link>
          <div className="mt-7">
            <h1 className="font-display-hero text-4xl uppercase leading-tight tracking-wide text-ink sm:text-6xl">
              {jam.heading}
            </h1>
            <span className="mt-4 inline-flex rounded border border-border-dark bg-brand-lime px-2.5 py-1 font-label-mono-bold text-[11px] uppercase tracking-wide text-ink">
              {jam.category}
            </span>
            <p className="mt-5 max-w-3xl whitespace-pre-line text-base leading-7 text-on-surface-variant">
              {jam.description}
            </p>

            <div className="mt-7">
              {user ? (
                <JamRegistrationForm
                  jamSlug={jam.slug}
                  verified={isEmailVerified(user)}
                  alreadyRegistered={alreadyRegistered}
                />
              ) : (
                <div>
                  <p className="mb-3 text-sm text-on-surface-variant">
                    Sign in to join this free Jam.
                  </p>
                  <Link
                    href={`/login?next=${encodeURIComponent(`/jams/${jam.slug}`)}`}
                    className="inline-flex rounded border-2 border-border-dark bg-brand-lime px-6 py-3 font-label-mono-bold text-sm uppercase tracking-wide text-ink shadow-sm transition hover:bg-brand-blue hover:text-surface-canvas"
                  >
                    Join this Jam
                  </Link>
                </div>
              )}
            </div>

            {jam.imageUrl && (
              <Image
                src={jam.imageUrl}
                alt=""
                width={1200}
                height={675}
                unoptimized
                className="mt-8 max-h-[28rem] w-full rounded border-2 border-border-dark object-cover"
              />
            )}
          </div>

          <section className="mt-10 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-sm sm:p-6">
            <h2 className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">
              Jam details
            </h2>
            <dl className="mt-4 grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
              <Detail label="Date" value={eventDate} />
              <Detail label="Time" value={eventTime} />
              <Detail label="Venue" value={jam.venue} />
              <Detail label="Discord access" value="Shared after you join" />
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
      <dt className="font-label-mono-bold text-[11px] uppercase tracking-wide text-on-surface-variant">
        {label}
      </dt>
      <dd className="mt-1 font-semibold text-ink">{value}</dd>
    </div>
  );
}
