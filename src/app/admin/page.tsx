import { redirect } from "next/navigation";
import { getSessionUser } from "@/middlewares/auth";
import { registrationService } from "@/services/registrationService";
import AdminLayout from "@/components/app/AdminLayout";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") {
    redirect("/login?next=/admin");
  }

  const pageSize = 25;
  const [registrations, workshops] = await Promise.all([
    registrationService.listForAdmin(1, pageSize, {}),
    registrationService.adminSummary(),
  ]);

  return (
    <AdminLayout
      initialItems={registrations.items}
      initialTotal={registrations.total}
      initialCounts={{
        total: registrations.total,
        pending: registrations.counts.pending,
        verified: registrations.counts.verified,
        rejected: registrations.counts.rejected,
      }}
      initialPage={1}
      initialPageSize={pageSize}
      workshops={workshops}
    />
  );
}
