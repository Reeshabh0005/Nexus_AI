import pg from "pg";

// PostgreSQL storage. Without DATABASE_URL the site still works, it just saves nothing.
const url = process.env.DATABASE_URL;
const pool = url ? new pg.Pool({ connectionString: url, max: 5 }) : null;
pool?.on("error", (e) => console.error("Database:", e.message));

let ready;
function setup() {
  ready ||= pool.query(`CREATE TABLE IF NOT EXISTS analyses (
    id SERIAL PRIMARY KEY,
    engine TEXT NOT NULL,
    inputs JSONB,
    report JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`).catch((e) => { ready = null; throw e; });
  return ready;
}

// Images are deliberately not stored.
export async function saveAnalysis(engine, inputs, report) {
  if (!pool) return;
  try {
    await setup();
    await pool.query("INSERT INTO analyses (engine, inputs, report) VALUES ($1, $2, $3)",
      [engine, JSON.stringify(inputs || {}), JSON.stringify(report)]);
  } catch (e) {
    console.error("Could not save analysis:", e.message);
  }
}
