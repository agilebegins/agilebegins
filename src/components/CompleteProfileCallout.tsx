"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  userId: string;
  profileCompleted: boolean;
  isOnProfilePage: boolean;
};

export default function CompleteProfileCallout({
  userId,
  profileCompleted,
  isOnProfilePage,
}: Props) {
  const [dismissed, setDismissed] = useState<boolean | null>(null);
  const storageKey = `complete-profile-callout:${userId}`;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setDismissed(window.sessionStorage.getItem(storageKey) === "dismissed");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [storageKey]);

  if (dismissed !== false || profileCompleted || isOnProfilePage) return null;

  function dismiss() {
    window.sessionStorage.setItem(storageKey, "dismissed");
    setDismissed(true);
  }

  return (
    <aside
      aria-label="Complete your builder profile"
      className="absolute right-0 top-full z-[60] mt-3 w-72 rounded border-2 border-border-dark bg-surface-canvas p-4 text-left shadow-[4px_4px_0px_#000000] sm:w-80"
    >
      <span
        aria-hidden="true"
        className="absolute -top-[9px] right-3 size-4 rotate-45 border-l-2 border-t-2 border-border-dark bg-surface-canvas"
      />
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss profile reminder"
        className="absolute right-2 top-2 rounded p-1 text-on-surface-variant transition hover:bg-surface hover:text-ink"
      >
        <X size={15} />
      </button>
      <p className="font-label-mono-bold text-[10px] uppercase tracking-widest text-brand-blue">
        Action required
      </p>
      <p className="mt-2 pr-3 text-sm leading-relaxed text-ink">
        Complete your profile to unlock Campus HQs &amp; Drops.
      </p>
      <Link
        href="/profile"
        className="mt-3 inline-flex rounded border-2 border-border-dark bg-brand-lime px-3 py-2 font-label-mono-bold text-xs uppercase text-ink shadow-[2px_2px_0px_#000000] transition hover:bg-brand-blue hover:text-white"
      >
        Complete Profile →
      </Link>
    </aside>
  );
}
