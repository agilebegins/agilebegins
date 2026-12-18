"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import CollegeAutocomplete, {
  type CollegeSelection,
} from "@/components/CollegeAutocomplete";
import { emitAuthChanged } from "@/lib/authEvents";
import { apiFetch } from "@/lib/clientFetch";
import type { BuilderProfileView } from "@/services/builderProfileService";
import {
  BUILDER_TRACKS,
  type BuilderTrack,
} from "@/validators/builderProfile";

type Props = {
  initialProfile: BuilderProfileView;
  profileCompleted: boolean;
  githubConnected: boolean;
  githubUsername?: string;
  children: ReactNode;
};

interface SaveResponse {
  profile: BuilderProfileView;
  profileCompleted: boolean;
}

function collegeSelectionFromProfile(
  profile: BuilderProfileView
): CollegeSelection | null {
  if (!profile.collegeName) return null;
  return {
    aisheCode: profile.collegeAisheCode,
    name: profile.collegeName,
    city: "",
    district: "",
    state: "",
    aliases: "",
    isVerifiedCollege: profile.isVerifiedCollege,
  };
}

function isSaveResponse(value: unknown): value is SaveResponse {
  if (typeof value !== "object" || value === null) return false;
  const result = value as Record<string, unknown>;
  if (typeof result.profileCompleted !== "boolean") return false;
  if (typeof result.profile !== "object" || result.profile === null) return false;
  const profile = result.profile as Record<string, unknown>;
  return (
    typeof profile.fullName === "string" &&
    typeof profile.collegeAisheCode === "string" &&
    typeof profile.collegeName === "string" &&
    typeof profile.isVerifiedCollege === "boolean" &&
    (typeof profile.graduationYear === "number" ||
      profile.graduationYear === null) &&
    Array.isArray(profile.builderTracks) &&
    profile.builderTracks.every((track) =>
      BUILDER_TRACKS.includes(track as BuilderTrack)
    ) &&
    typeof profile.discordUsername === "string"
  );
}

function errorMessage(value: unknown): string {
  if (typeof value !== "object" || value === null) {
    return "Could not save your profile. Please try again.";
  }
  const body = value as Record<string, unknown>;
  if (typeof body.error === "string") return body.error;
  if (typeof body.fields === "object" && body.fields !== null) {
    const first = Object.values(body.fields).find(
      (message): message is string => typeof message === "string"
    );
    if (first) return first;
  }
  return "Could not save your profile. Please try again.";
}

function ProfileTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded border border-border-dark/20 bg-surface px-3 py-1.5 text-xs font-medium text-ink">
      {children}
    </span>
  );
}

export default function BuilderProfileExperience({
  initialProfile,
  profileCompleted,
  githubConnected,
  githubUsername,
  children,
}: Props) {
  const router = useRouter();
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(!profileCompleted);
  const [form, setForm] = useState(initialProfile);
  const [college, setCollege] = useState<CollegeSelection | null>(() =>
    collegeSelectionFromProfile(initialProfile)
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function startEditing() {
    setForm(profile);
    setCollege(collegeSelectionFromProfile(profile));
    setError(null);
    setSaved(false);
    setEditing(true);
  }

  function cancelEditing() {
    setForm(profile);
    setCollege(collegeSelectionFromProfile(profile));
    setError(null);
    setSaved(false);
    setEditing(false);
  }

  function toggleTrack(track: BuilderTrack) {
    setForm((current) => ({
      ...current,
      builderTracks: current.builderTracks.includes(track)
        ? current.builderTracks.filter((item) => item !== track)
        : [...current.builderTracks, track],
    }));
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);

    try {
      const response = await apiFetch("/api/profile/builder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          collegeAisheCode: college?.isVerifiedCollege
            ? college.aisheCode
            : "",
          collegeName: college?.name ?? "",
          isVerifiedCollege: college?.isVerifiedCollege ?? false,
        }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        setError(errorMessage(payload));
        return;
      }
      if (!isSaveResponse(payload)) {
        setError("The server returned an invalid profile response.");
        return;
      }

      setProfile(payload.profile);
      setForm(payload.profile);
      setCollege(collegeSelectionFromProfile(payload.profile));
      setSaved(true);
      if (payload.profileCompleted) setEditing(false);
      emitAuthChanged();
      router.refresh();
    } catch {
      setError("Could not save your profile. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  const connectedHandle = githubUsername?.trim();
  const discordHandle = profile.discordUsername.replace(/^@/, "");

  return (
    <div className="mt-8">
      {!profileCompleted ? (
        <header className="mb-6 border-b-2 border-border-dark pb-5">
          <p className="font-label-mono-sm text-xs uppercase tracking-widest text-brand-blue">
            Builder profile setup
          </p>
          <h1 className="mt-2 font-display-hero text-3xl uppercase tracking-wide text-ink sm:text-4xl">
            Complete Your Profile
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
            Add the details people need to find you, collaborate, and connect
            through Campus HQs and Drops.
          </p>
        </header>
      ) : (
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-border-dark pb-5">
          <div>
            <p className="font-label-mono-sm text-xs uppercase tracking-widest text-brand-blue">
              Builder profile
            </p>
            <h1 className="mt-2 font-display-hero text-3xl uppercase tracking-wide text-ink sm:text-4xl">
              {profile.fullName}
            </h1>
          </div>
          {!editing && (
            <button
              type="button"
              onClick={startEditing}
              className="rounded border border-border-dark/25 px-3 py-2 text-xs font-semibold text-ink transition hover:bg-surface"
            >
              Edit Profile
            </button>
          )}
        </header>
      )}

      <section className="rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-label-mono-sm text-[11px] uppercase tracking-wide text-on-surface-variant">
              GitHub
            </p>
            {githubConnected ? (
              <span className="mt-1 inline-flex rounded border border-border-dark/20 bg-surface px-3 py-1.5 text-sm font-medium text-ink">
                {connectedHandle ? `@${connectedHandle}` : "Connected"}
              </span>
            ) : (
              <p className="mt-1 text-sm text-on-surface-variant">
                Link GitHub to show your existing activity.
              </p>
            )}
          </div>
          {!githubConnected && (
            <Link
              href="/api/auth/github/start?next=%2Fprofile"
              className="rounded border-2 border-border-dark bg-brand-lime px-3 py-2 font-label-mono-bold text-xs uppercase text-ink transition hover:bg-brand-blue hover:text-white"
            >
              Connect GitHub
            </Link>
          )}
        </div>
      </section>

      {editing ? (
        <form
          onSubmit={saveProfile}
          className="mt-6 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:p-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-label-mono-sm text-xs uppercase tracking-wide text-ink">
                Full Name
              </span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                value={form.fullName}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    fullName: event.target.value,
                  }))
                }
                className="w-full rounded border-2 border-border-dark bg-surface-canvas px-3 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block font-label-mono-sm text-xs uppercase tracking-wide text-ink">
                Graduation Year
              </span>
              <select
                required
                value={form.graduationYear ?? ""}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    graduationYear: event.target.value
                      ? Number(event.target.value)
                      : null,
                  }))
                }
                className="w-full rounded border-2 border-border-dark bg-surface-canvas px-3 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-brand-blue"
              >
                <option value="" disabled>
                  Select your graduation year
                </option>
                {[2025, 2026, 2027, 2028, 2029, 2030].map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>

            <div className="sm:col-span-2">
              <CollegeAutocomplete
                initialSelection={college}
                onChange={(selection) => {
                  setCollege(selection);
                  setForm((current) => ({
                    ...current,
                    collegeAisheCode: selection?.isVerifiedCollege
                      ? selection.aisheCode
                      : "",
                    collegeName: selection?.name ?? "",
                    isVerifiedCollege:
                      selection?.isVerifiedCollege ?? false,
                  }));
                }}
              />
            </div>

            <fieldset className="sm:col-span-2">
              <legend className="mb-2 font-label-mono-sm text-xs uppercase tracking-wide text-ink">
                Primary Builder Track
              </legend>
              <div className="flex flex-wrap gap-2">
                {BUILDER_TRACKS.map((track) => {
                  const selected = form.builderTracks.includes(track);
                  return (
                    <button
                      key={track}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleTrack(track)}
                      className={`rounded-full border px-3 py-1.5 text-sm transition ${
                        selected
                          ? "border-brand-blue bg-brand-blue text-white"
                          : "border-border-dark/25 bg-surface text-ink hover:border-brand-blue"
                      }`}
                    >
                      {track}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="block sm:col-span-2">
              <span className="mb-1.5 block font-label-mono-sm text-xs uppercase tracking-wide text-ink">
                Discord Username
              </span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="off"
                value={form.discordUsername}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    discordUsername: event.target.value,
                  }))
                }
                placeholder="Your Discord username"
                className="w-full rounded border-2 border-border-dark bg-surface-canvas px-3 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </label>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          {saved && (
            <p className="mt-4 text-sm text-green-800" role="status">
              Profile saved.
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 font-label-mono-bold text-xs uppercase tracking-wide text-ink shadow-[3px_3px_0px_#000000] transition hover:bg-brand-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save Profile"}
            </button>
            {profileCompleted && (
              <button
                type="button"
                onClick={cancelEditing}
                disabled={saving}
                className="rounded border border-border-dark/25 px-4 py-2.5 text-xs font-semibold text-ink transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      ) : (
        <section
          aria-label="Builder profile details"
          className="mt-6 rounded border-2 border-border-dark bg-surface-canvas p-5 shadow-[4px_4px_0px_#000000] sm:p-7"
        >
          <div className="flex flex-wrap gap-2">
            <ProfileTag>{profile.fullName}</ProfileTag>
            <ProfileTag>
              {profile.isVerifiedCollege ? "Verified College" : "Campus"}
              {": "}
              {profile.collegeName}
              {!profile.isVerifiedCollege && " · Unverified"}
            </ProfileTag>
            <ProfileTag>Class of {profile.graduationYear}</ProfileTag>
            {profile.builderTracks.map((track) => (
              <ProfileTag key={track}>{track}</ProfileTag>
            ))}
            <ProfileTag>Discord: @{discordHandle}</ProfileTag>
          </div>
        </section>
      )}

      <div className="mt-6">{children}</div>
    </div>
  );
}
