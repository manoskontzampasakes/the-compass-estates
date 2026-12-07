import { createHash } from "node:crypto";
import { sql } from "./db";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

export async function checkQuoteRateLimit(ip: string): Promise<{
  allowed: boolean;
  remaining: number;
}> {
  const ipHash = createHash("sha256").update(ip || "unknown").digest("hex");
  const cutoff = new Date(Date.now() - WINDOW_MS).toISOString();

  await sql(`DELETE FROM quote_rate_limits WHERE created_at < $1`, [cutoff]);

  const rows = await sql<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM quote_rate_limits WHERE ip_hash = $1 AND created_at >= $2`,
    [ipHash, cutoff],
  );
  const count = Number(rows[0]?.count ?? 0);

  if (count >= MAX_REQUESTS) {
    return { allowed: false, remaining: 0 };
  }

  await sql(`INSERT INTO quote_rate_limits (ip_hash) VALUES ($1)`, [ipHash]);
  return { allowed: true, remaining: MAX_REQUESTS - count - 1 };
}
