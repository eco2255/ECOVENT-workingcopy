import { getDb } from './server/db';
import { blogArticles } from './drizzle/schema';

async function seedBlogArticles() {
  const db = await getDb();
  if (!db) {
    console.error('DB unavailable');
    process.exit(1);
  }

  const articles = [
    {
      slug: 'ventilation-systems-guide',
      titleAr: 'دليل شامل لأنظمة التهوية الحديثة',
      titleEn: 'Complete Guide to Modern Ventilation Systems',
      excerptAr: 'تعرف على أحدث تقنيات التهوية والمراوح الصناعية وكيفية اختيار النظام المناسب',
      excerptEn: 'Learn about the latest ventilation technologies and how to choose the right system',
      contentAr: '# أنظمة التهوية المركزية\n\nتعتبر أنظمة التهوية المركزية من أهم المكونات في المباني الحديثة. توفر هذه الأنظمة تدفق هواء منتظم وصحي في جميع أنحاء المبنى.\n\n## الفوائد الرئيسية\n- تحسين جودة الهواء\n- توفير الطاقة\n- الراحة الحرارية',
      contentEn: '# Central Ventilation Systems\n\nCentral ventilation systems are among the most important components in modern buildings. These systems provide regular and healthy airflow throughout the building.\n\n## Key Benefits\n- Improved air quality\n- Energy savings\n- Thermal comfort',
      category: 'تقني',
      featuredImage: '/images/blog/ventilation.jpg',
      isPublished: true,
      publishedAt: new Date('2024-01-15')
    },
    {
      slug: 'industrial-fans-maintenance',
      titleAr: 'نصائح الصيانة الدورية للمراوح الصناعية',
      titleEn: 'Maintenance Tips for Industrial Fans',
      excerptAr: 'تعلم كيفية الحفاظ على كفاءة المراوح الصناعية من خلال الصيانة الدورية والفحص المنتظم',
      excerptEn: 'Learn how to maintain the efficiency of industrial fans through regular maintenance',
      contentAr: '# صيانة المراوح الصناعية\n\nالصيانة الدورية ضرورية لضمان استمرارية كفاءة المراوح الصناعية.\n\n## خطوات الصيانة\n1. فحص المحامل\n2. تنظيف الريش\n3. معايرة الأنظمة\n4. اختبار الأداء',
      contentEn: '# Industrial Fan Maintenance\n\nRegular maintenance is essential to ensure the continuous efficiency of industrial fans.\n\n## Maintenance Steps\n1. Check bearings\n2. Clean blades\n3. Calibrate systems\n4. Test performance',
      category: 'صيانة',
      featuredImage: '/images/blog/maintenance.jpg',
      isPublished: true,
      publishedAt: new Date('2024-02-10')
    },
    {
      slug: 'air-quality-standards',
      titleAr: 'معايير جودة الهواء الدولية والمحلية',
      titleEn: 'International and Local Air Quality Standards',
      excerptAr: 'تطرق إلى المعايير العالمية والمحلية لجودة الهواء والتزام المنشآت بها',
      excerptEn: 'Understanding international air quality standards and compliance requirements',
      contentAr: '# معايير جودة الهواء\n\nتوجد معايير دولية وموحدة لجودة الهواء في المباني والمصانع.\n\n## المعايير الرئيسية\n- ISO 4406 (نقاء الهواء)\n- EN 13779 (التهوية)\n- ASHRAE 55 (الراحة الحرارية)',
      contentEn: '# Air Quality Standards\n\nThere are international standards for air quality in buildings and factories.\n\n## Main Standards\n- ISO 4406 (Air Purity)\n- EN 13779 (Ventilation)\n- ASHRAE 55 (Thermal Comfort)',
      category: 'معايير',
      featuredImage: '/images/blog/standards.jpg',
      isPublished: true,
      publishedAt: new Date('2024-03-05')
    }
  ];

  for (const article of articles) {
    try {
      await db.insert(blogArticles).values(article);
      console.log('✓ Added:', article.titleAr);
    } catch (err) {
      console.error('✗ Failed to add', article.titleAr, ':', (err as Error).message);
    }
  }

  console.log('\nVerifying articles...');
  const rows = await db.select().from(blogArticles);
  console.log('Total articles now:', rows.length);
  process.exit(0);
}

seedBlogArticles().catch(console.error);
