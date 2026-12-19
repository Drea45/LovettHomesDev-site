import { listPartners } from "@/lib/partners-db";

export const dynamic = "force-dynamic";

export default async function PartnersDashboard() {
  let partners;
  try {
    partners = await listPartners();
  } catch (error) {
    console.error("Could not load partners dashboard:", error);
    return (
      <main className="dashboard-page page-width">
        <h1>Partners dashboard</h1>
        <p role="alert">Could not load partners. Check the database configuration and try again.</p>
      </main>
    );
  }

  return (
    <main className="dashboard-page page-width">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">LOVETT HOMES</p>
          <h1>Partners dashboard</h1>
        </div>
        <a className="button contractor-submit" href="/partners-dashboard/download">
          Download CSV
        </a>
      </div>
      <p className="dashboard-warning">
        This dashboard is not protected. Anyone with its URL can view, edit, and download partner information.
      </p>
      {partners.length === 0 ? (
        <p>No contractor submissions yet.</p>
      ) : (
        <div className="dashboard-table-wrap">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">Representative</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Website</th>
                <th scope="col">Skillsets</th>
                <th scope="col">Partnership interest</th>
                <th scope="col">Submitted</th>
                <th scope="col">Edit</th>
              </tr>
            </thead>
            <tbody>
              {partners.map((partner) => (
                <tr key={partner.id}>
                  <td>{partner.companyName}</td>
                  <td>{partner.representativeName}</td>
                  <td>{partner.email}</td>
                  <td>{partner.phone}</td>
                  <td>{partner.website || "—"}</td>
                  <td className="dashboard-long-text">{partner.skillsets}</td>
                  <td className="dashboard-long-text">{partner.partnershipInterest}</td>
                  <td>{new Date(partner.createdAt).toLocaleDateString("en-US", { timeZone: "UTC" })}</td>
                  <td><a href={`/partners-dashboard/${partner.id}`}>Edit</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
