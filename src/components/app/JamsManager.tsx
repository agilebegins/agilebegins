"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/clientFetch";
import type { JamStatus, JamView } from "@/models/jam";

interface JamForm {
  title: string;
  categoryTag: string;
  description: string;
  tagline: string;
  skillLevelBadge: string;
  attendeeCountText: string;
  ctaText: string;
  ctaLink: string;
  discordAccess: string;
  roadmap: { title: string; description: string }[];
  takeaways: string[];
  codeSnippetHeader: string;
  codeSnippetLines: string;
  imageUrl: string;
  date: string;
  time: string;
  venue: string;
  status: JamStatus;
}

interface JamAttendee {
  _id: string;
  name: string;
  email: string;
  attendance: boolean;
  createdAt: string;
}

interface JamToast {
  kind: "success" | "error";
  title: string;
  message: string;
}

const EMPTY_FORM: JamForm = {
  title: "",
  categoryTag: "",
  description: "",
  tagline: "",
  skillLevelBadge: "",
  attendeeCountText: "",
  ctaText: "",
  ctaLink: "",
  discordAccess: "Shared after you join",
  roadmap: [],
  takeaways: [],
  codeSnippetHeader: "",
  codeSnippetLines: "",
  imageUrl: "",
  date: "",
  time: "",
  venue: "",
  status: "coming_soon",
};

const INPUT =
  "w-full rounded border border-[#586070] bg-[#f7f8fc] px-3 py-2.5 text-sm text-ink outline-none placeholder:text-on-surface-variant/70 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15";
const LABEL =
  "mb-1.5 block text-xs font-label-mono-bold uppercase tracking-wide text-ink/85";
const PRIMARY_BUTTON =
  "rounded border border-[#b8c28d] bg-brand-lime px-4 py-2.5 text-xs font-label-mono-bold uppercase tracking-wide text-ink shadow-sm transition hover:bg-brand-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-50";

function formFromJam(jam: JamView): JamForm {
  return {
    title: jam.title,
    categoryTag: jam.categoryTag,
    description: jam.description,
    tagline: jam.tagline,
    skillLevelBadge: jam.skillLevelBadge ?? "",
    attendeeCountText: jam.attendeeCountText ?? "",
    ctaText: jam.ctaText ?? "",
    ctaLink: jam.ctaLink ?? "",
    discordAccess: jam.discordAccess,
    roadmap: jam.roadmap.map(({ title, description }) => ({ title, description })),
    takeaways: [...jam.takeaways],
    codeSnippetHeader: jam.codeSnippet?.headerText ?? "",
    codeSnippetLines: jam.codeSnippet?.lines.join("\n") ?? "",
    imageUrl: jam.imageUrl ?? "",
    date: jam.date ?? "",
    time: jam.time ?? "",
    venue: jam.venue,
    status: jam.status,
  };
}

async function readBody(response: Response) {
  return (await response.json().catch(() => ({}))) as {
    error?: string;
    jams?: JamView[];
    jam?: JamView;
    registrations?: JamAttendee[];
  };
}

export default function JamsManager() {
  const [jams, setJams] = useState<JamView[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<JamForm>(EMPTY_FORM);
  const [attendees, setAttendees] = useState<JamAttendee[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<JamToast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const loadJams = useCallback(async (): Promise<JamView[]> => {
    setLoading(true);
    try {
      const response = await apiFetch("/api/admin/jams");
      const body = await readBody(response);
      if (!response.ok) throw new Error(body.error ?? "Could not load jams.");
      const rows = body.jams ?? [];
      setJams(rows);
      setSelectedId((current) =>
        current && rows.some((jam) => jam._id === current)
          ? current
          : rows[0]?._id ?? null
      );
      return rows;
    } catch (cause) {
      setToast({
        kind: "error",
        title: "Could not load jams",
        message: cause instanceof Error ? cause.message : "Please try again.",
      });
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function loadInitialJams() {
      try {
        const response = await apiFetch("/api/admin/jams");
        const body = await readBody(response);
        if (!response.ok) throw new Error(body.error ?? "Could not load jams.");
        if (active) {
          const rows = body.jams ?? [];
          setJams(rows);
          setSelectedId(rows[0]?._id ?? null);
          if (rows[0]) setForm(formFromJam(rows[0]));
        }
      } catch (cause) {
        if (active) {
          setToast({
            kind: "error",
            title: "Could not load jams",
            message: cause instanceof Error ? cause.message : "Please try again.",
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadInitialJams();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const selected = jams.find((jam) => jam._id === selectedId);
    if (!selected) return;

    const jamId = selected._id;
    let active = true;
    async function loadAttendees() {
      try {
        const response = await apiFetch(`/api/admin/jams/${jamId}/registrations`);
        const body = await readBody(response);
        if (!response.ok) throw new Error(body.error ?? "Could not load attendees.");
        if (active) setAttendees(body.registrations ?? []);
      } catch (cause) {
        if (active) {
          setToast({
            kind: "error",
            title: "Could not load attendees",
            message: cause instanceof Error ? cause.message : "Please try again.",
          });
        }
      }
    }
    void loadAttendees();
    return () => {
      active = false;
    };
  }, [jams, selectedId]);

  function startNewJam() {
    setSelectedId(null);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setAttendees([]);
    setToast(null);
  }

  function startEditing(jam: JamView) {
    setSelectedId(jam._id);
    setEditingId(jam._id);
    setToast(null);
  }

  async function saveJam(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setToast(null);
    try {
      const response = await apiFetch(
        editingId ? `/api/admin/jams/${editingId}` : "/api/admin/jams",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            roadmap: form.roadmap.map((step, index) => ({
              ...step,
              stepNumber: String(index + 1).padStart(2, "0"),
            })),
            takeaways: form.takeaways.map((item) => item.trim()).filter(Boolean),
            codeSnippet:
              form.codeSnippetHeader.trim() || form.codeSnippetLines.trim()
                ? {
                    headerText: form.codeSnippetHeader,
                    lines: form.codeSnippetLines
                      .split(/\r?\n/)
                      .map((line) => line.trim())
                      .filter(Boolean),
                  }
                : null,
          }),
        }
      );
      const body = await readBody(response);
      if (!response.ok) throw new Error(body.error ?? "Could not save this jam.");
      setToast({
        kind: "success",
        title: editingId ? "Jam updated" : "Jam created",
        message: `${form.title} is ready.`,
      });
      setEditingId(null);
      const rows = await loadJams();
      if (body.jam) {
        setSelectedId(body.jam._id);
        setForm(formFromJam(body.jam));
      } else if (rows[0]) {
        setSelectedId(rows[0]._id);
        setForm(formFromJam(rows[0]));
      }
    } catch (cause) {
      setToast({
        kind: "error",
        title: "Could not save this jam",
        message: cause instanceof Error ? cause.message : "Please review the form and try again.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function toggleAttendance(attendee: JamAttendee) {
    if (!selectedId) return;
    setToast(null);
    try {
      const response = await apiFetch(
        `/api/admin/jams/${selectedId}/registrations`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            registrationId: attendee._id,
            attendance: !attendee.attendance,
          }),
        }
      );
      const body = await readBody(response);
      if (!response.ok) throw new Error(body.error ?? "Could not update attendance.");
      setAttendees((rows) =>
        rows.map((row) =>
          row._id === attendee._id
            ? { ...row, attendance: !attendee.attendance }
            : row
        )
      );
      setToast({
        kind: "success",
        title: "Attendance updated",
        message: `${attendee.name} marked ${attendee.attendance ? "absent" : "attended"}.`,
      });
    } catch (cause) {
      setToast({
        kind: "error",
        title: "Could not update attendance",
        message: cause instanceof Error ? cause.message : "Please try again.",
      });
    }
  }

  const selectedJam = jams.find((jam) => jam._id === selectedId);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-7">
      {toast && (
        <div className="fixed right-4 top-4 z-[80] w-[calc(100vw-2rem)] max-w-sm">
          <div
            role={toast.kind === "error" ? "alert" : "status"}
            className={`flex items-start gap-3 rounded border border-[#d3dbea] bg-white p-4 shadow-[2px_2px_0_#000000] ${
              toast.kind === "success" ? "border-l-8 border-l-brand-lime" : "border-l-8 border-l-red-500"
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d3dbea] font-bold ${
                toast.kind === "success" ? "bg-brand-lime text-ink" : "bg-red-100 text-red-900"
              }`}
            >
              {toast.kind === "success" ? "✓" : "!"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink">{toast.title}</p>
              <p className="mt-1 text-sm leading-5 text-ink/75">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="rounded px-1 font-bold text-ink/70 hover:bg-surface-container"
            >
              ×
            </button>
          </div>
        </div>
      )}
      <header className="mb-6 flex flex-col gap-4 rounded border border-[#d9e0ec] bg-white/90 p-4 shadow-sm sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div>
          <p className="mb-1 font-label-mono-bold text-[11px] uppercase tracking-[0.16em] text-brand-blue">
            Admin workspace / Events
          </p>
          <h1 className="font-display-hero text-3xl uppercase tracking-wide text-ink sm:text-4xl">
            Jams &amp; Sessions
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/75">
            Create and publish jam details, then manage attendee lists and attendance here.
          </p>
        </div>
        <button type="button" onClick={startNewJam} className={`${PRIMARY_BUTTON} shrink-0`}>
          Create a jam
        </button>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.8fr)]">
        <aside className="min-w-0 rounded border border-[#d9e0ec] bg-white/90 p-4 shadow-sm xl:sticky xl:top-6">
          <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#e3e8f1] pb-3">
            <h2 className="font-display-hero text-lg uppercase tracking-wide text-ink">
              All jams
            </h2>
            <span className="rounded border border-[#d4ddbc] bg-[#f0f5d4] px-2 py-0.5 font-label-mono-bold text-xs text-ink">{jams.length}</span>
          </div>
          {loading ? (
            <p className="py-6 text-sm text-on-surface-variant">Loading jams…</p>
          ) : jams.length === 0 ? (
            <p className="py-6 text-sm text-on-surface-variant">
              No jams yet. Create one to publish it on the workshops page.
            </p>
          ) : (
            <div className="flex max-h-[calc(100vh-12rem)] flex-col gap-2 overflow-y-auto pr-1">
              {jams.map((jam) => (
                <button
                  type="button"
                  key={jam._id}
                  onClick={() => {
                    setSelectedId(jam._id);
                    setEditingId(null);
                    setForm(formFromJam(jam));
                    setAttendees([]);
                    setToast(null);
                  }}
                  className={`w-full rounded border-2 px-3 py-2.5 text-left transition-colors ${
                    selectedId === jam._id
                      ? "border border-[#c9d4ac] bg-[#effdac] shadow-sm"
                      : "border border-[#323335] bg-white hover:bg-[#f7f8fc]"
                  }`}
                >
                  <span className="block text-left text-sm font-bold leading-snug text-ink">{jam.title}</span>
                  <span className="mt-1.5 flex items-center justify-between gap-2 text-xs text-ink/75">
                    <span>
                      {jam.status === "coming_soon" || !jam.date
                        ? "Coming soon"
                        : `${jam.date}${jam.time ? ` · ${jam.time}` : ""}`}
                    </span>
                    <span>{jam.registrationCount ?? 0} seats</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </aside>

        <div className="min-w-0 space-y-5">
          <form
            onSubmit={saveJam}
            className="space-y-5 rounded border border-[#d9e0ec] bg-white/95 p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#e3e8f1] pb-4">
              <div>
                <p className="mb-1 font-label-mono-bold text-[11px] uppercase tracking-[0.16em] text-brand-blue">{editingId ? "Edit jam" : "New jam"}</p>
                <h2 className="font-display-hero text-xl uppercase tracking-wide text-ink sm:text-2xl">
                  {editingId ? "Update jam" : "Create a jam"}
                </h2>
              </div>
              {selectedJam && !editingId && (
                <button
                  type="button"
                  onClick={() => startEditing(selectedJam)}
                  className="rounded border border-[#d3dbea] bg-[#f8f9fc] px-4 py-2.5 text-sm font-bold text-ink hover:bg-[#eef1f7]"
                >
                  Edit selected
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <p className="sm:col-span-2 font-label-mono-bold text-xs uppercase tracking-[0.16em] text-brand-blue">
                Page copy &amp; call to action
              </p>
              <Field label="Title" className="sm:col-span-2">
                <input
                  required
                  maxLength={120}
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  placeholder="How Pros deal with AI?"
                  className={INPUT}
                />
              </Field>
              <Field label="Category tag">
                <input
                  required
                  maxLength={50}
                  value={form.categoryTag}
                  onChange={(event) => setForm({ ...form, categoryTag: event.target.value })}
                  placeholder="AI & workflows"
                  className={INPUT}
                />
              </Field>
              <Field label="Skill level badge (optional)">
                <input
                  maxLength={100}
                  value={form.skillLevelBadge}
                  onChange={(event) => setForm({ ...form, skillLevelBadge: event.target.value })}
                  placeholder="BEGINNER FRIENDLY • NO EXP NEEDED"
                  className={INPUT}
                />
              </Field>
              <Field label="Tagline" className="sm:col-span-2">
                <input
                  maxLength={300}
                  value={form.tagline}
                  onChange={(event) => setForm({ ...form, tagline: event.target.value })}
                  placeholder="A one-sentence outcome or hook for this jam"
                  className={INPUT}
                />
              </Field>
              <Field label="Attendee count badge (optional)">
                <input
                  maxLength={100}
                  value={form.attendeeCountText}
                  onChange={(event) => setForm({ ...form, attendeeCountText: event.target.value })}
                  placeholder="42+ builders joining"
                  className={INPUT}
                />
              </Field>
              <Field label="CTA button text (optional)">
                <input
                  maxLength={80}
                  value={form.ctaText}
                  onChange={(event) => setForm({ ...form, ctaText: event.target.value })}
                  placeholder="Uses the schedule-based default"
                  className={INPUT}
                />
              </Field>
              <Field label="CTA link (optional)">
                <input
                  maxLength={500}
                  value={form.ctaLink}
                  onChange={(event) => setForm({ ...form, ctaLink: event.target.value })}
                  placeholder="https://… or /signup"
                  className={INPUT}
                />
              </Field>
              <p className="mt-2 border-t border-[#e3e8f1] pt-5 font-label-mono-bold text-xs uppercase tracking-[0.16em] text-brand-blue sm:col-span-2">
                Schedule &amp; location
              </p>
              <Field label="Schedule">
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm({ ...form, status: event.target.value as JamStatus })
                  }
                  className={INPUT}
                >
                  <option value="open">Date confirmed</option>
                  <option value="coming_soon">Coming soon (hide date)</option>
                  <option value="completed">Completed (hidden)</option>
                </select>
              </Field>
              <p className="rounded border border-[#dce3ef] bg-[#f4f6fb] px-3 py-2 text-sm leading-6 text-ink sm:col-span-2">
                Registration stays open for every upcoming jam. Choose Coming soon to hide its date and time publicly.
              </p>
              <Field label="Date">
                <input
                  required={form.status === "open"}
                  type="date"
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                  className={INPUT}
                />
              </Field>
              <Field label="Time">
                <input
                  required={form.status === "open"}
                  type="time"
                  value={form.time}
                  onChange={(event) => setForm({ ...form, time: event.target.value })}
                  className={INPUT}
                />
              </Field>
              <Field label="Venue / platform">
                <input
                  required
                  maxLength={200}
                  value={form.venue}
                  onChange={(event) => setForm({ ...form, venue: event.target.value })}
                  placeholder="Live on Discord"
                  className={INPUT}
                />
              </Field>
              <Field label="Discord access">
                <input
                  required
                  maxLength={300}
                  value={form.discordAccess}
                  onChange={(event) => setForm({ ...form, discordAccess: event.target.value })}
                  placeholder="Shared after you join"
                  className={INPUT}
                />
              </Field>
              <Field label="Image URL (optional)">
                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={(event) => setForm({ ...form, imageUrl: event.target.value })}
                  placeholder="https://…"
                  className={INPUT}
                />
              </Field>
              <Field label="Description" className="sm:col-span-2">
                <textarea
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  placeholder="What attendees will learn or build…"
                  className={`${INPUT} resize-y`}
                />
              </Field>
            </div>
            <section className="space-y-4 border-t border-[#e3e8f1] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">Roadmap</p>
                  <p className="mt-1 text-sm text-ink/75">Add up to four attendee steps.</p>
                </div>
                <button
                  type="button"
                  disabled={form.roadmap.length >= 4}
                  onClick={() =>
                    setForm({
                      ...form,
                      roadmap: [...form.roadmap, { title: "", description: "" }],
                    })
                  }
                  className="rounded border border-[#d3dbea] bg-[#f7f8fc] px-4 py-2.5 text-sm font-bold text-ink hover:bg-[#eef2f8] disabled:opacity-50"
                >
                  Add step
                </button>
              </div>
              {form.roadmap.map((step, index) => (
                <div key={index} className="grid gap-4 rounded border border-[#dce3ef] bg-[#f6f7fb] p-4 sm:grid-cols-2">
                  <Field label={`Step ${String(index + 1).padStart(2, "0")} title`}>
                    <input
                      required
                      maxLength={120}
                      value={step.title}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          roadmap: form.roadmap.map((item, itemIndex) =>
                            itemIndex === index ? { ...item, title: event.target.value } : item
                          ),
                        })
                      }
                      placeholder="Fork & clone"
                      className={INPUT}
                    />
                  </Field>
                  <Field label="Description">
                    <input
                      required
                      maxLength={500}
                      value={step.description}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          roadmap: form.roadmap.map((item, itemIndex) =>
                            itemIndex === index ? { ...item, description: event.target.value } : item
                          ),
                        })
                      }
                      placeholder="Describe what attendees will do"
                      className={INPUT}
                    />
                  </Field>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        roadmap: form.roadmap.filter((_, itemIndex) => itemIndex !== index),
                      })
                    }
                    className="justify-self-start text-sm font-bold uppercase tracking-wide text-ink underline sm:col-span-2"
                  >
                    Remove step
                  </button>
                </div>
              ))}
            </section>
            <section className="space-y-4 border-t border-[#e3e8f1] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">Takeaways</p>
                  <p className="mt-1 text-sm text-ink/75">List practical outcomes attendees will leave with.</p>
                </div>
                <button
                  type="button"
                  disabled={form.takeaways.length >= 12}
                  onClick={() => setForm({ ...form, takeaways: [...form.takeaways, ""] })}
                  className="rounded border border-[#d3dbea] bg-[#f7f8fc] px-4 py-2.5 text-sm font-bold text-ink hover:bg-[#eef2f8] disabled:opacity-50"
                >
                  Add takeaway
                </button>
              </div>
              {form.takeaways.map((takeaway, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    maxLength={250}
                    value={takeaway}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        takeaways: form.takeaways.map((item, itemIndex) =>
                          itemIndex === index ? event.target.value : item
                        ),
                      })
                    }
                    placeholder="Your first merged Pull Request"
                    className={INPUT}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        takeaways: form.takeaways.filter((_, itemIndex) => itemIndex !== index),
                      })
                    }
                    aria-label={`Remove takeaway ${index + 1}`}
                    className="rounded border border-[#d3dbea] bg-[#f7f8fc] px-3 text-sm font-bold text-ink hover:bg-[#eef2f8]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </section>
            <section className="grid gap-4 border-t border-[#e3e8f1] pt-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <p className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">Hero terminal preview (optional)</p>
                <p className="mb-3 mt-1 text-sm text-ink/75">Leave both fields blank to hide the preview.</p>
              </div>
              <Field label="Terminal header">
                <input
                  maxLength={100}
                  value={form.codeSnippetHeader}
                  onChange={(event) => setForm({ ...form, codeSnippetHeader: event.target.value })}
                  placeholder="bash — agilebegins"
                  className={INPUT}
                />
              </Field>
              <Field label="Commands / text (one line each)" className="sm:col-span-2">
                <textarea
                  rows={4}
                  maxLength={10000}
                  value={form.codeSnippetLines}
                  onChange={(event) => setForm({ ...form, codeSnippetLines: event.target.value })}
                  placeholder={"$ git checkout -b my-first-pr\n$ git commit -m 'feat: add profile'\n$ git push origin my-first-pr"}
                  className={`${INPUT} resize-y font-mono`}
                />
              </Field>
            </section>
            <div className="flex flex-wrap items-center gap-3 border-t border-[#e3e8f1] pt-5">
              <button type="submit" disabled={saving} className={PRIMARY_BUTTON}>
                {saving ? "Saving…" : editingId ? "Save changes" : "Create jam"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="rounded border border-[#d3dbea] bg-[#f7f8fc] px-4 py-2.5 text-sm font-bold text-ink hover:bg-[#eef2f8]"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {selectedJam && !editingId && (
            <section className="rounded border border-[#d9e0ec] bg-white/90 p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e8f1] pb-3">
                <div>
                  <p className="mb-1 font-label-mono-bold text-xs uppercase tracking-[0.16em] text-brand-blue">Attendees</p>
                  <h2 className="font-display-hero text-xl uppercase text-ink">
                    {selectedJam.title}
                    <span className="ml-2 font-label-mono-bold text-sm font-normal text-ink/70">
                      ({attendees.length})
                    </span>
                  </h2>
                </div>
                <a
                  href={`/api/admin/jams/${selectedJam._id}/registrations?format=csv`}
                  className="rounded border border-[#d3dbea] bg-[#f7f8fc] px-4 py-2.5 text-sm font-bold text-ink hover:bg-[#eef2f8]"
                >
                  Export attendees
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[35rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#dce3ef] bg-[#f4f6fa] text-xs font-label-mono-bold uppercase tracking-wide text-ink">
                      <th className="px-3 py-3">Name</th>
                      <th className="px-3 py-3">Email</th>
                      <th className="px-3 py-3">Registered</th>
                      <th className="px-3 py-3 text-right">Attendance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendees.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-3 py-8 text-center text-sm text-ink/75">
                          No seats claimed yet.
                        </td>
                      </tr>
                    ) : attendees.map((attendee) => (
                      <tr key={attendee._id} className="border-b border-[#e6eaf2] last:border-0 hover:bg-[#f8f9fc]">
                        <td className="px-3 py-3.5 font-semibold text-ink">{attendee.name}</td>
                        <td className="px-3 py-3.5 text-ink/75">{attendee.email}</td>
                        <td className="px-3 py-3.5 text-ink/75">
                          {new Date(attendee.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => void toggleAttendance(attendee)}
                            className={`rounded border px-3 py-1.5 text-xs font-semibold ${
                              attendee.attendance
                                ? "border border-[#c9d4ac] bg-[#f0f5d4] text-ink"
                                : "border border-[#d3dbea] bg-[#f7f8fc] text-ink hover:bg-[#eef2f8]"
                            }`}
                          >
                            {attendee.attendance ? "Attended" : "Mark attended"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={className}>
      <span className={LABEL}>{label}</span>
      {children}
    </label>
  );
}
