import { notFound } from "next/navigation";
import InterestForm from "@/app/mini-farms/interest-form";
import { getMiniFarmInterest } from "@/lib/mini-farm-interests-db";

export const dynamic = "force-dynamic";

export default async function EditClientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();

  let interest;
  try {
    interest = await getMiniFarmInterest(id);
  } catch (error) {
    console.error("Could not load client:", error);
    return (
      <main className="dashboard-page page-width">
        <a className="text-link" href="/client-dashboard">&larr; Back to dashboard</a>
        <h1>Edit client</h1>
        <p role="alert">Could not load this client. Check the database configuration and try again.</p>
      </main>
    );
  }
  if (!interest) notFound();

  return (
    <main className="contractor-section">
      <div className="page-width">
        <a className="text-link" href="/client-dashboard">&larr; Back to dashboard</a>
        <div className="contractor-inner">
          <div className="contractor-copy">
            <p className="eyebrow">CLIENT DASHBOARD</p>
            <h1>Edit client</h1>
          </div>
          <InterestForm interest={interest} />
        </div>
      </div>
    </main>
  );
}
