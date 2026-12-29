"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

type PaymentStatus = "pending" | "verified" | "rejected";

interface RegistrationItem {
  _id: string;
  userId: string;
  workshopId: string;
  workshopTitle: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  branch: string;
  year: string;
  transactionId: string | null;
  paymentStatus: PaymentStatus;
  emailVerified: boolean;
  confirmationMailSent: boolean;
  meetingLinkSent: boolean;
  attendance: boolean;
  createdAt: string;
  hasScreenshot: boolean;
}

interface RegistrationCounts {
  total: number;
  pending: number;
  verified: number;
  rejected: number;
}

interface AdminDashboardProps {
  initialItems: RegistrationItem[];
  initialTotal: number;
  initialCounts: RegistrationCounts;
  initialPage: number;
  initialPageSize: number;
  workshops: Array<{
    _id: string;
    number: string;
    slug: string;
    title: string;
    status: string;
    total: number;
    pending: number;
    verified: number;
    rejected: number;
    attended: number;
  }>;
  workshopFilter?: string | null;
  onWorkshopFilterChange?: (workshopId: string | null) => void;
}

const STATUS_COLOR: Record<PaymentStatus, string> = {
  pending: "bg-brand-lime/20 text-brand-lime-dark border-brand-lime-dark/30",
  verified: "bg-brand-blue-light text-brand-blue border-brand-blue/20",
  rejected: "bg-surface-container text-on-surface-variant border-border",
};

const STATUS_LABEL: Record<PaymentStatus, string> = {
  pending: "Pending",
  verified: "Verified",
  rejected: "Rejected",
};

async function apiJson(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<unknown> {
  const res = await fetch(input, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as {
      error?: string;
      fields?: Record<string, string>;
    };
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  if (res.status === 204 || res.headers.get("content-length") === "0") {
    return null;
  }
  return res.json();
}

export default function AdminDashboard(props: AdminDashboardProps) {
  const [items, setItems] = useState<RegistrationItem[]>(props.initialItems);
  const [total, setTotal] = useState(props.initialTotal);
  const [counts, setCounts] = useState<RegistrationCounts>(props.initialCounts);
  const [page, setPage] = useState(props.initialPage);
  const [pageSize, setPageSize] = useState(props.initialPageSize);
  const workshopFilter = props.workshopFilter ?? null;
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    text: string;
    kind: "success" | "error";
  } | null>(null);

  useEffect(() => {
    if (!statusMessage && !error) return;
    const timeout = window.setTimeout(() => {
      setStatusMessage(null);
      setError(null);
    }, 4500);
    return () => window.clearTimeout(timeout);
  }, [error, statusMessage]);

  const fetchRegistrations = useCallback(
    async (
      pageNum: number,
      pageSz: number,
      wkFilter: string | null,
      stFilter: PaymentStatus | null,
      srch: string
    ) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        params.set("page", String(pageNum));
        params.set("pageSize", String(pageSz));
        if (wkFilter) params.set("workshopId", wkFilter);
        if (stFilter) params.set("status", stFilter);
        if (srch.trim()) params.set("search", srch.trim());

        const data = (await apiJson(
          `/api/admin/registrations?${params.toString()}`
        )) as {
          items: RegistrationItem[];
          total: number;
          page: number;
          pageSize: number;
          counts: RegistrationCounts;
        };

        setItems(data.items);
        setTotal(data.total);
        setCounts(data.counts);
        setPage(data.page);
        setPageSize(data.pageSize);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load registrations.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleAction = useCallback(
    async (id: string, action: "verify" | "reject" | "send-confirmation") => {
      setError(null);
      setStatusMessage(null);
      try {
        await apiJson(`/api/admin/${action}`, {
          method: "POST",
          body: JSON.stringify({ id }),
        });
        setStatusMessage({
          text:
            action === "verify"
              ? "Payment verified and confirmation email sent."
              : action === "reject"
              ? "Registration rejected."
              : "Confirmation email sent.",
          kind: "success",
        });
        await fetchRegistrations(page, pageSize, workshopFilter, statusFilter, search);
      } catch (err) {
        setStatusMessage({
          text: err instanceof Error ? err.message : "Action failed.",
          kind: "error",
        });
      }
    },
    [fetchRegistrations, page, pageSize, search, statusFilter, workshopFilter]
  );

  const handleAttendance = useCallback(
    async (id: string, current: boolean) => {
      setError(null);
      setStatusMessage(null);
      try {
        await apiJson("/api/admin/attendance", {
          method: "POST",
          body: JSON.stringify({ id, attendance: !current }),
        });
        setStatusMessage({
          text: `Attendance marked as ${!current}.`,
          kind: "success",
        });
        await fetchRegistrations(page, pageSize, workshopFilter, statusFilter, search);
      } catch (err) {
        setStatusMessage({
          text: err instanceof Error ? err.message : "Failed to update attendance.",
          kind: "error",
        });
      }
    },
    [fetchRegistrations, page, pageSize, search, statusFilter, workshopFilter]
  );

  const handleDownloadCsv = useCallback(() => {
    const params = new URLSearchParams();
    if (workshopFilter) params.set("workshopId", workshopFilter);
    if (statusFilter) params.set("status", statusFilter);
    if (search.trim()) params.set("search", search.trim());
    params.set("format", "csv");
    const url = `/api/admin/registrations?${params.toString()}`;
    const link = document.createElement("a");
    link.href = url;
    link.download = "registrations.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [workshopFilter, statusFilter, search]);

  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const toast = error
    ? { text: error, kind: "error" as const }
    : statusMessage;

  const statusBadge = (status: PaymentStatus): ReactNode => (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${STATUS_COLOR[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-7">
      {toast && (
        <div className="fixed right-4 top-4 z-[80] w-[calc(100vw-2rem)] max-w-sm">
          <div
            role={toast.kind === "error" ? "alert" : "status"}
            className={`flex items-start gap-3 rounded border-2 border-border-dark bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.14)] ${
              toast.kind === "success" ? "border-l-8 border-l-brand-lime" : "border-l-8 border-l-red-500"
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-border-dark font-bold ${
                toast.kind === "success" ? "bg-brand-lime text-ink" : "bg-red-100 text-red-900"
              }`}
            >
              {toast.kind === "success" ? "✓" : "!"}
            </span>
            <p className="min-w-0 flex-1 text-sm leading-5 text-ink">{toast.text}</p>
            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setError(null);
              }}
              aria-label="Dismiss notification"
              className="rounded px-1 font-bold text-ink/70 hover:bg-surface-container"
            >
              ×
            </button>
          </div>
        </div>
      )}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded border-2 border-border-dark bg-surface-canvas p-4 shadow-sm lg:flex-row lg:items-end sm:p-5">
        <div>
          <p className="mb-1 font-label-mono-bold text-[11px] uppercase tracking-[0.16em] text-brand-blue">Admin workspace / Registrations</p>
          <h1 className="font-display-hero text-3xl uppercase tracking-wide text-ink sm:text-4xl">
            Registrations
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/75">
            Manage workshop registrations, verify payments, and export attendance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadCsv}
            disabled={loading || total === 0}
            className="flex items-center gap-2 rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 text-xs font-label-mono-bold uppercase tracking-wide text-ink shadow-sm transition hover:bg-brand-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total" value={counts.total} />
        <StatCard label="Pending" value={counts.pending} variant="pending" />
        <StatCard label="Verified" value={counts.verified} variant="verified" />
        <StatCard label="Rejected" value={counts.rejected} variant="rejected" />
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-col gap-3 rounded border-2 border-border-dark bg-surface-canvas p-4 shadow-sm sm:flex-row sm:items-end">
        <div className="relative w-full sm:w-64">
          <label className="mb-1.5 block text-xs font-label-mono-bold uppercase tracking-wider text-ink">
            Workshop
          </label>
          <select
            value={workshopFilter ?? ""}
            onChange={(e) => {
              const val = e.target.value || null;
              setPage(1);
              props.onWorkshopFilterChange?.(val);
              void fetchRegistrations(1, pageSize, val, statusFilter, search);
            }}
            className="block w-full rounded border-2 border-border-dark bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          >
            <option value="">All workshops</option>
            {props.workshops.map((w) => (
              <option key={w._id} value={w._id}>
                {w.number} — {w.title}
              </option>
            ))}
          </select>
        </div>
        <div className="relative w-full sm:w-48">
          <label className="mb-1.5 block text-xs font-label-mono-bold uppercase tracking-wider text-ink">
            Status
          </label>
          <select
            value={statusFilter ?? ""}
            onChange={(e) => {
              const val = (e.target.value || null) as PaymentStatus | null;
              setStatusFilter(val);
              setPage(1);
              void fetchRegistrations(1, pageSize, workshopFilter, val, search);
            }}
            className="block w-full rounded border-2 border-border-dark bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="verified">Verified</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <div className="relative w-full">
          <label className="mb-1.5 block text-xs font-label-mono-bold uppercase tracking-wider text-ink">
            Search
          </label>
          <input
            type="text"
            placeholder="name, email, phone, txn id…"
            value={search}
            onChange={(e) => {
              const val = e.target.value;
              setSearch(val);
              setPage(1);
              void fetchRegistrations(1, pageSize, workshopFilter, statusFilter, val);
            }}
            className="block w-full rounded border-2 border-border-dark bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>
        <button
          onClick={() => {
            props.onWorkshopFilterChange?.(null);
            setStatusFilter(null);
            setSearch("");
            setPage(1);
            void fetchRegistrations(1, pageSize, null, null, "");
          }}
          className="rounded border-2 border-border-dark bg-brand-lime px-4 py-2.5 text-xs font-label-mono-bold uppercase tracking-wide text-ink shadow-sm transition hover:bg-brand-blue hover:text-white"
        >
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded border-2 border-border-dark bg-surface-canvas shadow-sm">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-border-dark bg-ink text-xs font-label-mono-bold uppercase tracking-wide text-white">
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Workshop</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Details</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-on-surface-variant">
                  No registrations found.
                </td>
              </tr>
            ) : (
              items.map((row) => (
                <tr
                  key={row._id}
                  className="border-b border-border-dark/20 last:border-0 hover:bg-brand-lime/20"
                >
                  <td className="px-4 py-3.5">
                    <div className="font-bold text-ink">{row.name}</div>
                    <div className="mt-1 text-sm text-ink/75">{row.email}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-sm font-semibold text-ink">{row.workshopTitle}</div>
                    <div className="mt-1 text-sm text-ink/75">
                      {row.phone}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">{statusBadge(row.paymentStatus)}</td>
                  <td className="px-4 py-3.5">
                    <div className="text-sm font-medium text-ink">{row.college}, {row.branch}</div>
                    <div className="mt-1 text-sm text-ink/75">
                      {row.year} • {row.transactionId ?? "No txn id"}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="flex flex-col gap-1.5 items-end">
                      {row.paymentStatus === "pending" ? (
                        <>
                          <button
                            onClick={() => handleAction(row._id, "verify")}
                            className="w-full rounded border-2 border-border-dark bg-brand-lime px-2.5 py-2 text-xs font-bold uppercase tracking-wide text-ink hover:bg-brand-lime-hover"
                          >
                            Verify
                          </button>
                          <button
                            onClick={() => handleAction(row._id, "reject")}
                            className="w-full rounded border-2 border-border-dark bg-white px-2.5 py-2 text-xs font-bold uppercase tracking-wide text-ink hover:bg-surface-container-high"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleAction(row._id, "send-confirmation")}
                            className="w-full rounded border-2 border-border-dark bg-brand-lime px-2.5 py-2 text-xs font-bold uppercase tracking-wide text-ink hover:bg-brand-lime-hover"
                          >
                            {row.confirmationMailSent ? "Resend Email" : "Send Email"}
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleAttendance(row._id, row.attendance)}
                        className="w-full rounded border-2 border-border-dark bg-white px-2.5 py-2 text-xs font-bold uppercase tracking-wide text-ink shadow-sm hover:bg-brand-lime/20"
                      >
                        {row.attendance ? "Mark Absent" : "Mark Attended"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-on-surface-variant">
            Showing {((page - 1) * pageSize + 1).toLocaleString()} to{" "}
            {Math.min(page * pageSize, total).toLocaleString()} of{" "}
            {total.toLocaleString()}
          </div>
          <div className="flex gap-1">
            <button
              onClick={() =>
                page > 1 &&
                void fetchRegistrations(
                  page - 1,
                  pageSize,
                  workshopFilter,
                  statusFilter,
                  search
                )
              }
              disabled={page === 1 || loading}
              className="rounded border-2 border-border-dark bg-surface-canvas px-3 py-2 text-sm font-bold text-ink shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              Prev
            </button>
            <span className="px-2 py-2 text-sm font-mono text-ink">
              {page} / {pageCount}
            </span>
            <button
              onClick={() =>
                page < pageCount &&
                void fetchRegistrations(
                  page + 1,
                  pageSize,
                  workshopFilter,
                  statusFilter,
                  search
                )
              }
              disabled={page === pageCount || loading}
              className="rounded border-2 border-border-dark bg-surface-canvas px-3 py-2 text-sm font-bold text-ink shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div className="mt-4 text-sm text-on-surface-variant">Loading…</div>
      )}
    </main>
  );
}

function StatCard({
  label,
  value,
  variant,
}: {
  label: string;
  value: number;
  variant?: PaymentStatus;
}) {
  const style: Record<PaymentStatus, string> = {
    pending: "text-brand-lime-dark",
    verified: "text-brand-blue",
    rejected: "text-on-surface-variant",
  };
  const v = style[variant ?? "verified"];
  return (
    <div className="rounded border-2 border-border-dark bg-surface-canvas p-4 shadow-sm">
      <div className="text-xs font-label-mono-bold uppercase tracking-[0.16em] text-ink/75">{label}</div>
      <div className={`mt-1.5 font-display-hero text-2xl ${v}`}>{value.toLocaleString()}</div>
    </div>
  );
}

