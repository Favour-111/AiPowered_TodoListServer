import { Pool } from "pg";

const isProd = process.env.NODE_ENV === "production";

// Use DATABASE_URL with sslmode=require already in the string
const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
      }
    : {
        // Support both DB_* and PG* naming conventions (local fallback)
        user: process.env.DB_USER || process.env.PGUSER,
        host: process.env.DB_HOST || process.env.PGHOST,
        database: process.env.DB_NAME || process.env.PGDATABASE,
        password: process.env.DB_PASSWORD || process.env.PGPASSWORD,
        port: process.env.DB_PORT
          ? Number(process.env.DB_PORT)
          : process.env.PGPORT
          ? Number(process.env.PGPORT)
          : 5432,
        ssl: isProd ? { rejectUnauthorized: false } : false,
      }
);

export default pool;
