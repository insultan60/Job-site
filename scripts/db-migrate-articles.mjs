/* Creates the `articles` table — Insights articles pushed in by the Metro PC
 * Poster Tool through /api/insights/webhook.
 *
 *   node --env-file=.env.local scripts/db-migrate-articles.mjs
 *
 * Additive and idempotent (CREATE TABLE IF NOT EXISTS). Optional: the app
 * also creates the table on first use (lib/server/insights.ts), but running
 * this first means the first publish does not depend on the app's database
 * user having CREATE privileges. Keep the definition in step with both
 * lib/server/insights.ts and db/schema.sql.
 */

import mysql from "mysql2/promise";

const conn = await mysql.createConnection({
  host: process.env.MYSQL_HOST,
  port: Number(process.env.MYSQL_PORT ?? 3306),
  database: process.env.MYSQL_DATABASE,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  connectTimeout: 15_000,
  ...(process.env.MYSQL_SSL === "true" ? { ssl: { rejectUnauthorized: true } } : {}),
});

try {
  const [[existing]] = await conn.query(
    `SELECT COUNT(*) AS n FROM information_schema.tables
      WHERE table_schema = ? AND table_name = 'articles'`,
    [process.env.MYSQL_DATABASE],
  );
  if (existing.n > 0) {
    console.log("articles — already exists, nothing to do.");
  } else {
    await conn.query(`
      CREATE TABLE IF NOT EXISTS articles (
        id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        slug       VARCHAR(120) NOT NULL,
        title      VARCHAR(255) NOT NULL,
        category   VARCHAR(100) NOT NULL,
        excerpt    TEXT NOT NULL,
        content    MEDIUMTEXT NOT NULL,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
        PRIMARY KEY (id),
        UNIQUE KEY uq_articles_slug (slug),
        KEY idx_articles_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
    `);
    console.log("articles — created.");
  }
} finally {
  await conn.end();
}
