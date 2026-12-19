import { listPartners } from "@/lib/partners-db";
import { csvCell } from "@/lib/csv";

export async function GET() {
  let partners;
  try {
    partners = await listPartners();
  } catch (error) {
    console.error("Could not export partners:", error);
    return new Response("Could not export partners. Check the database configuration and try again.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const rows = [
    ["Company Name", "Representative Name", "Email", "Phone Number", "Website", "Skillsets", "Partnership Interest", "Submitted"],
    ...partners.map((partner) => [
      partner.companyName,
      partner.representativeName,
      partner.email,
      partner.phone,
      partner.website,
      partner.skillsets,
      partner.partnershipInterest,
      partner.createdAt,
    ]),
  ];

  return new Response(rows.map((row) => row.map(csvCell).join(",")).join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="partners.csv"',
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
