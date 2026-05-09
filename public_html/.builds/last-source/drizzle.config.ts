import { defineConfig } from "drizzle-kit";

// هذا الرابط يتصل بقاعدة البيانات الموجودة على جهازك الآن (MySQL Local)
const localConnectionString = "mysql://root:root@127.0.0.1:3307/ecovent";

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    url: localConnectionString,
  },
});