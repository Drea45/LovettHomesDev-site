import { listMiniFarmInterests } from "@/lib/mini-farm-interests-db";

export const dynamic = "force-dynamic";

export default async function ClientDashboard() {
  let interests;
  try {
    interests = await listMiniFarmInterests();
  } catch (error) {
    console.error("Could not load client dashboard:", error);
    return (
      <main className="dashboard-page page-width">
        <h1>Client dashboard</h1>
        <p role="alert">Could not load clients. Check the database configuration and try again.</p>
      </main>
    );
  }

  return (
    <main className="dashboard-page page-width">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">LOVETT HOMES</p>
          <h1>Client dashboard</h1>
        </div>
        <a className="button contractor-submit" href="/client-dashboard/download">Download CSV</a>
      </div>
      <p className="dashboard-warning">
        This dashboard is not protected. Anyone with its URL can view, edit, and download client information.
      </p>
      {interests.length === 0 ? (
        <p>No Mini-Farm inquiries yet.</p>
      ) : (
        <div className="dashboard-table-wrap">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Submitted</th>
                <th scope="col">Edit</th>
              </tr>
            </thead>
            <tbody>
              {interests.map((interest) => (
                <tr key={interest.id}>
                  <td>{interest.name}</td>
                  <td>{interest.email}</td>
                  <td>{new Date(interest.createdAt).toLocaleDateString("en-US", { timeZone: "UTC" })}</td>
                  <td><a href={`/client-dashboard/${interest.id}`}>Edit</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
