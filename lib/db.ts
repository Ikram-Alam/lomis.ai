import { Pool, type QueryResultRow } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var _pgPool: Pool | undefined;
}

function createPool(): Pool {
  const rawConnectionString = process.env.DATABASE_URL;
  if (!rawConnectionString) {
    throw new Error("DATABASE_URL environment variable is not set.");
  }

  // Neon requires SSL; we set it explicitly below, so strip `sslmode` /
  // `channel_binding` from the URL — otherwise pg's connection-string parser
  // logs a process-level deprecation warning for `sslmode=require` on every
  // pool creation.
  const url = new URL(rawConnectionString);
  url.searchParams.delete("sslmode");
  url.searchParams.delete("channel_binding");

  return new Pool({
    connectionString: url.toString(),
    ssl: { rejectUnauthorized: false },
  });
}

function getPool(): Pool {
  if (!global._pgPool) {
    global._pgPool = createPool();
  }
  return global._pgPool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
) {
  return getPool().query<T>(text, params as never[]);
}
