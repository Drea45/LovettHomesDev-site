import { notFound } from "next/navigation";
import PartnerForm from "@/app/contractor-partnerships/partner-form";
import { getPartner } from "@/lib/partners-db";

export const dynamic = "force-dynamic";

export default async function EditPartnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();

  let partner;
  try {
    partner = await getPartner(id);
  } catch (error) {
    console.error("Could not load partner:", error);
    return (
      <main className="dashboard-page page-width">
        <a className="text-link" href="/partners-dashboard">&larr; Back to dashboard</a>
        <h1>Edit partner</h1>
        <p role="alert">Could not load this partner. Check the database configuration and try again.</p>
      </main>
    );
  }
  if (!partner) notFound();

  return (
    <main className="contractor-section">
      <div className="page-width">
        <a className="text-link" href="/partners-dashboard">&larr; Back to dashboard</a>
        <div className="contractor-inner">
          <div className="contractor-copy">
            <p className="eyebrow">PARTNERS DASHBOARD</p>
            <h1>Edit partner</h1>
          </div>
          <PartnerForm partner={partner} />
        </div>
      </div>
    </main>
  );
}
