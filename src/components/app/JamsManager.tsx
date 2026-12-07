"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "@/lib/clientFetch";
import type { JamStatus, JamView } from "@/models/jam";

interface JamForm {
  heading: string;
  description: string;
  category: string;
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

const EMPTY_FORM: JamForm = {
  heading: "",
  description: "",
  category: "",
  imageUrl: "",
  date: "",
  time: "",
  venue: "",
  status: "coming_soon",
};

const INPUT =
  "w-full rounded border border-border bg-surface-canvas px-3 py-2.5 text-sm text-ink outline-none placeholder:text-on-surface-variant focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";
const LABEL =
  "mb-1.5 block text-xs font-label-mono-bold uppercase tracking-wide text-on-surface-variant";
const PRIMARY_BUTTON =
  "rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 text-sm font-label-mono-bold uppercase tracking-wide text-ink shadow-sm transition hover:bg-brand-blue hover:text-surface-canvas disabled:cursor-not-allowed disabled:opacity-50";

function formFromJam(jam: JamView): JamForm {
  return {
    heading: jam.heading,
    description: jam.description,
    category: jam.category,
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
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const loadJams = useCallback(async (): Promise<JamView[]> => {
    setLoading(true);
    setError(null);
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
      setError(cause instanceof Error ? cause.message : "Could not load jams.");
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
          setError(cause instanceof Error ? cause.message : "Could not load jams.");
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
          setError(cause instanceof Error ? cause.message : "Could not load attendees.");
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
    setMessage(null);
    setError(null);
  }

  function startEditing(jam: JamView) {
    setSelectedId(jam._id);
    setEditingId(jam._id);
    setMessage(null);
    setError(null);
  }

  async function saveJam(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const response = await apiFetch(
        editingId ? `/api/admin/jams/${editingId}` : "/api/admin/jams",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const body = await readBody(response);
      if (!response.ok) throw new Error(body.error ?? "Could not save this jam.");
      setMessage(editingId ? "Jam updated." : "Jam created.");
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
      setError(cause instanceof Error ? cause.message : "Could not save this jam.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleAttendance(attendee: JamAttendee) {
    if (!selectedId) return;
    setError(null);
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
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update attendance.");
    }
  }

  const selectedJam = jams.find((jam) => jam._id === selectedId);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={LABEL}>Admin · Events</p>
          <h1 className="font-display-hero text-3xl uppercase tracking-wide text-ink">
            Jams &amp; Sessions
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-on-surface-variant">
            Create and publish jam details, then manage attendee lists and attendance here.
          </p>
        </div>
        <button type="button" onClick={startNewJam} className={PRIMARY_BUTTON}>
          Create a jam
        </button>
      </header>

      {error && (
        <p role="alert" className="mb-4 rounded border border-border-dark bg-surface-container px-4 py-3 text-sm text-ink">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="mb-4 rounded border border-brand-blue/30 bg-brand-blue-light px-4 py-3 text-sm text-brand-blue">
          {message}
        </p>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.7fr)]">
        <aside className="min-w-0 rounded border-2 border-border-dark bg-surface-canvas p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-label-mono-bold text-sm uppercase tracking-wide text-ink">
              All jams
            </h2>
            <span className="text-xs text-on-surface-variant">{jams.length}</span>
          </div>
          {loading ? (
            <p className="py-6 text-sm text-on-surface-variant">Loading jams…</p>
          ) : jams.length === 0 ? (
            <p className="py-6 text-sm text-on-surface-variant">
              No jams yet. Create one to publish it on the workshops page.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {jams.map((jam) => (
                <button
                  type="button"
                  key={jam._id}
                  onClick={() => {
                    setSelectedId(jam._id);
                    setEditingId(null);
                    setForm(formFromJam(jam));
                    setAttendees([]);
                    setMessage(null);
                    setError(null);
                  }}
                  className={`w-full rounded border px-3 py-3 text-left transition-colors ${
                    selectedId === jam._id
                      ? "border-brand-blue bg-brand-blue-light"
                      : "border-border bg-surface-canvas hover:bg-surface-container-low"
                  }`}
                >
                  <span className="block font-semibold text-ink">{jam.heading}</span>
                  <span className="mt-1 flex items-center justify-between gap-2 text-xs text-on-surface-variant">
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

        <div className="min-w-0 space-y-6">
          <form
            onSubmit={saveJam}
            className="space-y-4 rounded border-2 border-border-dark bg-surface-canvas p-4 shadow-sm sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className={LABEL}>{editingId ? "Edit details" : "New event"}</p>
                <h2 className="text-xl font-bold text-ink">
                  {editingId ? "Update jam" : "Create a jam"}
                </h2>
              </div>
              {selectedJam && !editingId && (
                <button
                  type="button"
                  onClick={() => startEditing(selectedJam)}
                  className="rounded border border-border px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-container-low"
                >
                  Edit selected
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Heading" className="sm:col-span-2">
                <input
                  required
                  maxLength={120}
                  value={form.heading}
                  onChange={(event) => setForm({ ...form, heading: event.target.value })}
                  placeholder="How Pros deal with AI?"
                  className={INPUT}
                />
              </Field>
              <Field label="Category">
                <input
                  required
                  maxLength={50}
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value })}
                  placeholder="AI & workflows"
                  className={INPUT}
                />
              </Field>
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
              <p className="text-sm text-on-surface-variant sm:col-span-2">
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
            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <button type="submit" disabled={saving} className={PRIMARY_BUTTON}>
                {saving ? "Saving…" : editingId ? "Save changes" : "Create jam"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="rounded border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-container-low"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {selectedJam && !editingId && (
            <section className="rounded border-2 border-border-dark bg-surface-canvas p-4 shadow-sm sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className={LABEL}>Attendees</p>
                  <h2 className="text-xl font-bold text-ink">
                    {selectedJam.heading}
                    <span className="ml-2 text-sm font-normal text-on-surface-variant">
                      ({attendees.length})
                    </span>
                  </h2>
                </div>
                <a
                  href={`/api/admin/jams/${selectedJam._id}/registrations?format=csv`}
                  className="rounded border border-border px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-container-low"
                >
                  Export attendees
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[35rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs uppercase tracking-wide text-on-surface-variant">
                      <th className="px-3 py-3">Name</th>
                      <th className="px-3 py-3">Email</th>
                      <th className="px-3 py-3">Registered</th>
                      <th className="px-3 py-3 text-right">Attendance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendees.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-3 py-8 text-center text-on-surface-variant">
                          No seats claimed yet.
                        </td>
                      </tr>
                    ) : attendees.map((attendee) => (
                      <tr key={attendee._id} className="border-b border-border last:border-0">
                        <td className="px-3 py-3 font-medium text-ink">{attendee.name}</td>
                        <td className="px-3 py-3 text-on-surface-variant">{attendee.email}</td>
                        <td className="px-3 py-3 text-on-surface-variant">
                          {new Date(attendee.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => void toggleAttendance(attendee)}
                            className={`rounded border px-3 py-1.5 text-xs font-semibold ${
                              attendee.attendance
                                ? "border-brand-blue/30 bg-brand-blue-light text-brand-blue"
                                : "border-border bg-surface-canvas text-on-surface-variant hover:bg-surface-container-low"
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
