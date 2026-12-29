"use client";

import Link from "next/link";
import { CalendarDays, ClipboardList, Home, X } from "lucide-react";
import { LogoutLink } from "@/app/LogoutLink";

export type AdminSection = "registrations" | "jams";

interface AdminSidebarProps {
  section: AdminSection;
  open: boolean;
  onNavigate: (section: AdminSection) => void;
  onClose: () => void;
}

const NAV_ITEMS: Array<{
  id: AdminSection;
  label: string;
  Icon: typeof ClipboardList;
}> = [
  { id: "registrations", label: "Registrations", Icon: ClipboardList },
  { id: "jams", label: "Jams & Sessions", Icon: CalendarDays },
];

export default function AdminSidebar({
  section,
  open,
  onNavigate,
  onClose,
}: AdminSidebarProps) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r-2 border-border-dark bg-white shadow-sm transition-transform duration-200 md:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
      aria-label="Admin navigation"
    >
      <div className="flex items-center justify-between border-b-2 border-border-dark bg-brand-lime px-5 py-5">
        <Link
          href="/"
          className="font-display-hero text-xl uppercase tracking-wide text-ink"
          onClick={onClose}
        >
          Agile Begins
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="rounded border-2 border-border-dark bg-white p-2 text-ink md:hidden"
        >
          <X size={18} />
        </button>
      </div>

      <div className="px-5 pb-3 pt-7">
        <p className="font-label-mono-bold text-xs uppercase tracking-[0.18em] text-brand-blue">
          Admin workspace
        </p>
      </div>
      <nav className="flex-1 space-y-2 px-3" aria-label="Admin sections">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = section === id;
          return (
            <button
              type="button"
              key={id}
              onClick={() => {
                onNavigate(id);
                onClose();
              }}
              aria-current={active ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded px-3 py-3 text-left text-sm font-semibold transition-colors ${
                active
                  ? "border-2 border-border-dark bg-brand-lime text-ink shadow-[3px_3px_0px_#000000]"
                  : "border-2 border-transparent text-ink hover:border-border-dark hover:bg-surface-container-low"
              }`}
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="space-y-2 border-t-2 border-border-dark px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded border-2 border-transparent px-3 py-3 text-sm font-semibold text-ink hover:border-border-dark hover:bg-surface-container-low"
        >
          <Home size={18} />
          Back to website
        </Link>
        <LogoutLink
          label="Sign out"
          className="flex w-full items-center gap-3 rounded border-2 border-transparent px-3 py-3 text-left text-sm font-semibold text-ink hover:border-border-dark hover:bg-surface-container-low"
        />
      </div>
    </aside>
  );
}
