import { csvCell } from "@/lib/csv";
import { listMiniFarmInterests } from "@/lib/mini-farm-interests-db";

export async function GET() {
  let interests;
  try {
    interests = await listMiniFarmInterests();
  } catch (error) {
    console.error("Could not export clients:", error);
    return new Response("Could not export clients. Check the database configuration and try again.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const rows = [
    ["Name", "Email", "Submitted"],
    ...interests.map((interest) => [interest.name, interest.email, interest.createdAt]),
  ];

  return new Response(rows.map((row) => row.map(csvCell).join(",")).join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="clients.csv"',
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
