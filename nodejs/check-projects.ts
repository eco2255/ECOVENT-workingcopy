import { getDb } from './server/db';
import { projects } from './drizzle/schema';

async function checkProjects() {
  const db = await getDb();
  if (!db) process.exit(1);

  const projs = await db.select().from(projects);
  console.log('\n=== CURRENT PROJECTS ===\n');
  projs.forEach(p => {
    console.log(`${p.titleAr}:`);
    console.log(`  Description: ${p.descriptionAr}`);
    console.log();
  });

  process.exit(0);
}

checkProjects().catch(console.error);
