import "server-only";
import { database } from "./database";
import type { Partner, PartnerInput } from "./partners";

const columns = `
  id::text, company_name AS "companyName", representative_name AS "representativeName",
  email, phone, website, skillsets, partnership_interest AS "partnershipInterest",
  created_at::text AS "createdAt"
`;

function values(partner: PartnerInput) {
  return [
    partner.companyName,
    partner.representativeName,
    partner.email,
    partner.phone,
    partner.website,
    partner.skillsets,
    partner.partnershipInterest,
  ];
}

export async function createPartner(partner: PartnerInput) {
  await database().query(
    `INSERT INTO partners
      (company_name, representative_name, email, phone, website, skillsets, partnership_interest)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    values(partner),
  );
}

export async function listPartners() {
  const result = await database().query<Partner>(
    `SELECT ${columns} FROM partners ORDER BY created_at DESC, id DESC`,
  );
  return result.rows;
}

export async function getPartner(id: string) {
  const result = await database().query<Partner>(
    `SELECT ${columns} FROM partners WHERE id::text = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function updatePartner(id: string, partner: PartnerInput) {
  const result = await database().query(
    `UPDATE partners SET
      company_name = $1, representative_name = $2, email = $3, phone = $4,
      website = $5, skillsets = $6, partnership_interest = $7
     WHERE id::text = $8`,
    [...values(partner), id],
  );
  return result.rowCount === 1;
}
