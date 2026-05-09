import { getDb } from './server/db';
import { projects } from './drizzle/schema';

async function fixProjects() {
  const db = await getDb();
  if (!db) {
    console.error('DB unavailable');
    process.exit(1);
  }

  // Delete all projects
  await db.delete(projects);
  console.log('✓ Cleared projects');

  // Restore projects with ALL details properly set
  const fullProjects = [
    {
      titleAr: 'مركز التسوق الخيري',
      titleEn: 'Al-Khair Commercial',
      descriptionAr: 'نظام تهوية متكامل لمركز تسوق تجاري حديث بمساحة 50,000 متر مربع مع أنظمة تبريد متقدمة وتحكم ذكي متطور، وتصميم هندسي متقن لضمان راحة الزبائن والموظفين',
      descriptionEn: 'Integrated ventilation system for modern commercial mall with 50,000 sqm with advanced cooling systems and smart control',
      category: 'commercial',
      imageUrl: '/images/blog/DSC01584.jpg',
      isFeatured: true,
      isActive: true,
      sortOrder: 1
    },
    {
      titleAr: 'مركز الشرف التجاري',
      titleEn: 'Al-Seif Commercial',
      descriptionAr: 'حل تهوية متقدم لمكاتب ومحلات تجارية مع أنظمة تنقية هواء ومراقبة بيئية متطورة، تضمن جودة هواء عالية وكفاءة طاقية',
      descriptionEn: 'Advanced ventilation solution for offices and retail spaces with air purification systems and environmental monitoring',
      category: 'commercial',
      imageUrl: '/images/blog/DSC09595.jpg',
      isFeatured: true,
      isActive: true,
      sortOrder: 2
    },
    {
      titleAr: 'برج سنامة الذكي',
      titleEn: 'Sanama Smart Tower',
      descriptionAr: 'نظام تهوية ذكي مع تحكم آلي ومراقبة بيئية في برج سكني حديث، يوفر راحة سكنية عالية مع كفاءة طاقية قصوى',
      descriptionEn: 'Smart HVAC system with automation and environmental monitoring in modern residential tower',
      category: 'residential',
      imageUrl: '/images/blog/snaaam.png',
      isFeatured: false,
      isActive: true,
      sortOrder: 3
    }
  ];

  for (const project of fullProjects) {
    await db.insert(projects).values(project);
  }
  console.log('✓ Restored 3 projects with complete details');

  console.log('\n✅ Projects restored with all information complete!');
  process.exit(0);
}

fixProjects().catch(console.error);
