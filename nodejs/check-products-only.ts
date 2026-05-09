import 'dotenv/config';
import { getAllProducts } from './server/db';

async function checkProducts() {
  try {
    console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Set' : 'Not set');
    const products = await getAllProducts();
    console.log('Products count:', products.length);
    products.forEach((product, index) => {
      console.log(`${index + 1}. ID: ${product.id}`);
      console.log(`   Name: ${product.nameAr}`);
      console.log(`   Description: ${product.descriptionAr}`);
      console.log(`   Image: ${product.imageUrl}`);
      console.log(`   Category: ${product.category}`);
      console.log(`   Specs: ${product.specifications}`);
      console.log('---');
    });
  } catch (error) {
    console.error('Error:', error);
  }
}

checkProducts();