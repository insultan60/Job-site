/* One-off, additive migration: adds users.profile_completed_notified_at so the
 * "new recruiter reached 100% profile" admin email fires once per recruiter.
 *
 *   node --env-file=.env scripts/db-migrate-profile-completed-notify.mjs
 *
 * Checks information_schema first — safe to re-run, never drops data.
 * Existing rows that are already 100% complete are backfilled so future edits
 * by previously onboarded recruiters don't re-trigger a "new signup" alert.
 */

import mysql from "mysql2/promise";

const conn = await mysql.createConnection({
  host: process.env.MYSQL_HOST,
  port: Number(process.env.MYSQL_PORT ?? 3306),
  database: process.env.MYSQL_DATABASE,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  connectTimeout: 15_000,
  ...(process.env.MYSQL_SSL === "true"
    ? { ssl: { rejectUnauthorized: true } }
    : {}),
});

try {
  const [existingColumn] = await conn.query(
    `SELECT column_name FROM information_schema.columns
      WHERE table_schema = ? AND table_name = 'users' AND column_name = 'profile_completed_notified_at'`,
    [process.env.MYSQL_DATABASE],
  );

  if (existingColumn.length) {
    console.log("  users.profile_completed_notified_at already exists — nothing to do.");
  } else {
    console.log("  Adding users.profile_completed_notified_at...");
    await conn.query(
      `ALTER TABLE users
         ADD COLUMN profile_completed_notified_at DATETIME(3) NULL AFTER profile_reminder_sent_at`,
    );

    const [backfill] = await conn.query(
      `UPDATE users
          SET profile_completed_notified_at = updated_at
        WHERE profile_completed_notified_at IS NULL
          AND TRIM(name) <> ''
          AND TRIM(company) <> ''
          AND TRIM(headline) <> ''
          AND TRIM(COALESCE(verification_video_id, '')) <> ''
          AND TRIM(phone) <> ''
          AND TRIM(photo_url) <> ''
          AND TRIM(location) <> ''
          AND TRIM(linkedin) <> ''
          AND TRIM(COALESCE(bio, '')) <> ''`,
    );
    console.log(`  Done. Backfilled ${backfill.affectedRows ?? 0} already-complete profile(s).`);
  }
} finally {
  await conn.end();
}
