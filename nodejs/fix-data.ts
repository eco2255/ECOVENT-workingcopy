import { getDb } from './server/db';
import { blogArticles, products } from './drizzle/schema';
import { eq } from 'drizzle-orm';

async function fixData() {
  const db = await getDb();
  if (!db) {
    console.error('DB unavailable');
    process.exit(1);
  }

  // Delete all articles (to remove duplicates)
  await db.delete(blogArticles);
  console.log('✓ Cleared all articles');

  // Insert 3 articles
  const articles = [
    {
      slug: 'ventilation-systems-guide',
      titleAr: 'دليل شامل لأنظمة التهوية الحديثة',
      titleEn: 'Complete Guide to Modern Ventilation Systems',
      excerptAr: 'تعرف على أحدث تقنيات التهوية والمراوح الصناعية وكيفية اختيار النظام المناسب',
      excerptEn: 'Learn about the latest ventilation technologies',
      contentAr: 'محتوى شامل عن أنظمة التهوية',
      contentEn: 'Comprehensive content about ventilation systems',
      category: 'تقني',
      featuredImage: '/images/blog/ventilation.jpg',
      isPublished: true,
      publishedAt: new Date('2024-01-15')
    },
    {
      slug: 'industrial-fans-maintenance',
      titleAr: 'نصائح الصيانة الدورية للمراوح الصناعية',
      titleEn: 'Maintenance Tips for Industrial Fans',
      excerptAr: 'تعلم كيفية الحفاظ على كفاءة المراوح الصناعية',
      excerptEn: 'Learn how to maintain industrial fans',
      contentAr: 'نصائح عملية للصيانة',
      contentEn: 'Practical maintenance tips',
      category: 'صيانة',
      featuredImage: '/images/blog/maintenance.jpg',
      isPublished: true,
      publishedAt: new Date('2024-02-10')
    },
    {
      slug: 'air-quality-standards',
      titleAr: 'معايير جودة الهواء الدولية والمحلية',
      titleEn: 'International Air Quality Standards',
      excerptAr: 'المعايير والمتطلبات الدولية',
      excerptEn: 'International standards and requirements',
      contentAr: 'شرح المعايير الدولية',
      contentEn: 'Explanation of international standards',
      category: 'معايير',
      featuredImage: '/images/blog/standards.jpg',
      isPublished: true,
      publishedAt: new Date('2024-03-05')
    }
  ];

  for (const article of articles) {
    await db.insert(blogArticles).values(article);
  }
  console.log('✓ Added 3 articles (without duplicates)');

  // Delete all products
  await db.delete(products);
  console.log('✓ Cleared all products');

  // Insert 5 products
  const productsList = [
    {
      nameAr: 'مراوح الطرد المركزي',
      nameEn: 'Centrifugal Fans',
      descriptionAr: 'مراوح طرد مركزي عالية الكفاءة مصممة للتطبيقات الصناعية الثقيلة',
      descriptionEn: 'High efficiency centrifugal fans designed for heavy industrial applications',
      category: 'industrial',
      imageUrl: '/images/products/centrifugal-fans.jpg',
      isActive: true,
      sortOrder: 1
    },
    {
      nameAr: 'مراوح محورية صناعية',
      nameEn: 'Industrial Axial Fans',
      descriptionAr: 'مراوح محورية قوية للتهوية العامة والتبريد',
      descriptionEn: 'Powerful axial fans for general ventilation and cooling',
      category: 'industrial',
      imageUrl: '/images/products/axial-fans.jpg',
      isActive: true,
      sortOrder: 2
    },
    {
      nameAr: 'أنظمة شفط الدخان',
      nameEn: 'Smoke Extraction Systems',
      descriptionAr: 'أنظمة شفط دخان متقدمة للسلامة من الحرائق',
      descriptionEn: 'Advanced smoke extraction systems for fire safety',
      category: 'safety',
      imageUrl: '/images/products/smoke-extraction.jpg',
      isActive: true,
      sortOrder: 3
    },
    {
      nameAr: 'مراوح السقف',
      nameEn: 'Roof Fans',
      descriptionAr: 'مراوح سقف مقاومة للعوامل الجوية',
      descriptionEn: 'Weather-resistant roof fans',
      category: 'commercial',
      imageUrl: '/images/products/roof-fans.jpg',
      isActive: true,
      sortOrder: 4
    },
    {
      nameAr: 'فلاتر الهواء الصناعية',
      nameEn: 'Industrial Air Filters',
      descriptionAr: 'فلاتر هواء عالية الكفاءة لتنقية الهواء',
      descriptionEn: 'High efficiency air filters for air purification',
      category: 'filtration',
      imageUrl: '/images/products/filters.jpg',
      isActive: true,
      sortOrder: 5
    }
  ];

  for (const product of productsList) {
    await db.insert(products).values(product);
  }
  console.log('✓ Added 5 products');

  console.log('\n✅ Database fixed successfully!');
  process.exit(0);
}

fixData().catch(console.error);
