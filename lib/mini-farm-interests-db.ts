import "server-only";
import { database } from "./database";
import type { MiniFarmInterest, MiniFarmInterestInput } from "./mini-farm-interests";

const columns = `id::text, name, email, created_at::text AS "createdAt"`;

export async function createMiniFarmInterest(interest: MiniFarmInterestInput) {
  await database().query(
    "INSERT INTO mini_farm_interests (name, email) VALUES ($1, $2)",
    [interest.name, interest.email],
  );
}

export async function listMiniFarmInterests() {
  const result = await database().query<MiniFarmInterest>(
    `SELECT ${columns} FROM mini_farm_interests ORDER BY created_at DESC, id DESC`,
  );
  return result.rows;
}

export async function getMiniFarmInterest(id: string) {
  const result = await database().query<MiniFarmInterest>(
    `SELECT ${columns} FROM mini_farm_interests WHERE id::text = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function updateMiniFarmInterest(id: string, interest: MiniFarmInterestInput) {
  const result = await database().query(
    "UPDATE mini_farm_interests SET name = $1, email = $2 WHERE id::text = $3",
    [interest.name, interest.email, id],
  );
  return result.rowCount === 1;
}
