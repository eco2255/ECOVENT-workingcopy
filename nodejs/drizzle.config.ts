import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";
dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is missing.");
}

// Add connection params for Hostinger MySQL aggressive timeouts
const dbUrl = process.env.DATABASE_URL.includes('?')
  ? process.env.DATABASE_URL
  : `${process.env.DATABASE_URL}?connectTimeout=60000`;

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    url: dbUrl,
  },
});