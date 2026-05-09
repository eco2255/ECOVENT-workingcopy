import { getDb } from './server/db';
import { products, blogArticles } from './drizzle/schema';

async function checkData() {
  const db = await getDb();
  if (!db) {
    console.error('DB unavailable');
    process.exit(1);
  }

  const productList = await db.select().from(products);
  const articleList = await db.select().from(blogArticles);

  console.log('Products in DB:', productList.length);
  console.log('Articles in DB:', articleList.length);
  
  console.log('\nArticles:');
  articleList.forEach((a, i) => {
    console.log(`  ${i+1}. ${a.slug} - isPublished: ${a.isPublished}`);
  });

  process.exit(0);
}

checkData().catch(console.error);
