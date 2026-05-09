import { getDb } from './server/db';
import { projects, services } from './drizzle/schema';

async function seedProjectsAndServices() {
  const db = await getDb();
  if (!db) {
    console.error('DB unavailable');
    process.exit(1);
  }

  // Insert Projects
  const projectsList = [
    {
      nameAr: 'مركز التسوق الخيري',
      nameEn: 'Al-Khair Commercial Center',
      descriptionAr: 'نظام تهوية متكامل لمركز تسوق تجاري حديث بمساحة 50,000 متر مربع',
      descriptionEn: 'Integrated ventilation system for modern commercial mall with 50,000 sqm',
      category: 'commercial',
      imageUrl: '/images/projects/commercial-center.jpg',
      isFeatured: true,
      isActive: true,
      sortOrder: 1
    },
    {
      nameAr: 'مركز الشرف التجاري',
      nameEn: 'Al-Seif Commercial Center',
      descriptionAr: 'حل تهوية متقدم لمكاتب ومحلات تجارية مع أنظمة تنقية هواء',
      descriptionEn: 'Advanced ventilation solution for offices and retail spaces with air purification',
      category: 'commercial',
      imageUrl: '/images/projects/commercial-complex.jpg',
      isFeatured: true,
      isActive: true,
      sortOrder: 2
    },
    {
      nameAr: 'برج سنامة الذكي',
      nameEn: 'Sanama Smart Tower',
      descriptionAr: 'نظام تهوية ذكي مع تحكم آلي ومراقبة بيئية في برج سكني حديث',
      descriptionEn: 'Smart HVAC system with automation and environmental monitoring in modern residential tower',
      category: 'residential',
      imageUrl: '/images/projects/smart-tower.jpg',
      isFeatured: false,
      isActive: true,
      sortOrder: 3
    }
  ];

  for (const project of projectsList) {
    await db.insert(projects).values(project);
  }
  console.log('✓ Added 3 projects');

  // Insert Services
  const servicesList = [
    {
      nameAr: 'التصميم والهندسة',
      nameEn: 'Design & Engineering',
      descriptionAr: 'خدمات تصميم وهندسة متقدمة لأنظمة التهوية حسب احتياجاتك الخاصة',
      descriptionEn: 'Advanced design and engineering services for ventilation systems',
      icon: 'design',
      isActive: true,
      sortOrder: 1
    },
    {
      nameAr: 'التصنيع والإنتاج',
      nameEn: 'Manufacturing & Production',
      descriptionAr: 'تصنيع مراوح التهوية والأنظمة المركزية بأعلى معايير الجودة',
      descriptionEn: 'Manufacturing of ventilation fans and central systems with highest quality standards',
      icon: 'manufacturing',
      isActive: true,
      sortOrder: 2
    },
    {
      nameAr: 'التركيب والتشغيل',
      nameEn: 'Installation & Operations',
      descriptionAr: 'تركيب احترافي وتشغيل الأنظمة مع ضمان كامل الخدمة',
      descriptionEn: 'Professional installation and system operations with full service warranty',
      icon: 'installation',
      isActive: true,
      sortOrder: 3
    },
    {
      nameAr: 'الصيانة الدورية',
      nameEn: 'Maintenance Services',
      descriptionAr: 'خدمات صيانة دورية وطوارئ للحفاظ على كفاءة الأنظمة',
      descriptionEn: 'Regular and emergency maintenance services to keep systems efficient',
      icon: 'maintenance',
      isActive: true,
      sortOrder: 4
    },
    {
      nameAr: 'كفاءة الطاقة',
      nameEn: 'Energy Efficiency',
      descriptionAr: 'حلول لتحسين كفاءة الطاقة وتقليل التكاليس التشغيلية',
      descriptionEn: 'Energy efficiency solutions to reduce operational costs',
      icon: 'energy',
      isActive: true,
      sortOrder: 5
    },
    {
      nameAr: 'الفحص والاختبار',
      nameEn: 'Testing & Inspection',
      descriptionAr: 'فحص واختبار شامل للأنظمة وفق المعايير الدولية',
      descriptionEn: 'Comprehensive testing and inspection according to international standards',
      icon: 'testing',
      isActive: true,
      sortOrder: 6
    }
  ];

  for (const service of servicesList) {
    await db.insert(services).values(service);
  }
  console.log('✓ Added 6 services');

  console.log('\n✅ Database seeded successfully!');
  process.exit(0);
}

seedProjectsAndServices().catch(console.error);
