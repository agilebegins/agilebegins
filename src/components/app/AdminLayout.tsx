"use client";

import { useState } from "react";
import AdminSidebar, { type AdminSection } from "./AdminSidebar";
import AdminDashboard from "./AdminDashboard";
import JamsManager from "./JamsManager";

interface Workshop {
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
}

interface AdminLayoutProps {
  initialItems: AdminDashboardProps["initialItems"];
  initialTotal: number;
  initialCounts: AdminDashboardProps["initialCounts"];
  initialPage: number;
  initialPageSize: number;
  workshops: Workshop[];
}

interface AdminDashboardProps {
  initialItems: Array<{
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
    paymentStatus: "pending" | "verified" | "rejected";
    emailVerified: boolean;
    confirmationMailSent: boolean;
    meetingLinkSent: boolean;
    attendance: boolean;
    createdAt: string;
    hasScreenshot: boolean;
  }>;
  initialTotal: number;
  initialCounts: {
    total: number;
    pending: number;
    verified: number;
    rejected: number;
  };
  initialPage: number;
  initialPageSize: number;
  workshops: Workshop[];
  workshopFilter?: string | null;
  onWorkshopFilterChange?: (workshopId: string | null) => void;
}

export default function AdminLayout(props: AdminLayoutProps) {
  const [section, setSection] = useState<AdminSection>("registrations");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [workshopFilter, setWorkshopFilter] = useState<string | null>(null);

  return (
    <div
      className={`min-h-screen ${
        section === "jams"
          ? "bg-gradient-to-br from-[#eff3fb] via-[#fafbfe] to-[#f4f1fa]"
          : "bg-surface"
      }`}
    >
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-ink/60 md:hidden"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <AdminSidebar
        section={section}
        open={sidebarOpen}
        onNavigate={setSection}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="min-h-screen min-w-0 md:pl-64">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b-2 border-border-dark bg-brand-lime px-4 py-3 md:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
            className="rounded border-2 border-border-dark bg-white px-3 py-2 text-sm font-bold text-ink"
          >
            Menu
          </button>
          <span className="font-label-mono-bold text-xs uppercase tracking-wide text-ink">
            Admin workspace
          </span>
        </header>
        {section === "jams" ? (
          <JamsManager />
        ) : (
          <AdminDashboard
            {...props}
            workshopFilter={workshopFilter}
            onWorkshopFilterChange={setWorkshopFilter}
          />
        )}
      </div>
    </div>
  );
}
