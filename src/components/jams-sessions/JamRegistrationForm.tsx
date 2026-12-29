"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/clientFetch";

export default function JamRegistrationForm({
  jamSlug,
  ctaText,
  verified,
  alreadyRegistered,
}: {
  jamSlug: string;
  ctaText: string;
  verified: boolean;
  alreadyRegistered: boolean;
}) {
  const router = useRouter();
  const [registered, setRegistered] = useState(alreadyRegistered);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function claimSeat() {
    setPending(true);
    setError(null);
    try {
      const response = await apiFetch(`/api/jams/${jamSlug}/registrations`, {
        method: "POST",
      });
      const body = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) throw new Error(body.error ?? "Could not claim your seat.");
      setRegistered(true);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not claim your seat.");
    } finally {
      setPending(false);
    }
  }

  if (registered) {
    return (
      <p role="status" className="rounded-[2px] border border-brand-blue/30 bg-brand-blue-light px-4 py-3 text-sm font-semibold text-brand-blue">
        Your seat is claimed. Discord details will be shared here soon.
      </p>
    );
  }
  if (!verified) {
    return (
      <p className="rounded-[2px] border border-border bg-surface-container-low px-4 py-3 text-sm text-on-surface-variant">
        Verify your account email before claiming a seat.
      </p>
    );
  }

  return (
    <div>
      {error && (
        <p role="alert" className="mb-3 rounded-[2px] border border-border-dark bg-surface-container px-4 py-3 text-sm text-ink">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={() => void claimSeat()}
        disabled={pending}
        className="inline-flex items-center justify-center rounded-[2px] border-2 border-border-dark bg-brand-lime px-6 py-3 font-label-mono-bold text-sm uppercase tracking-wide text-ink shadow-[2px_2px_0_#000000] transition hover:shadow-[1px_1px_0_#000000] hover:bg-brand-blue hover:text-surface-canvas disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Joining…" : ctaText}
      </button>
    </div>
  );
}
