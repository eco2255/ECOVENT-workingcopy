import { getDb } from './server/db';
import { projects } from './drizzle/schema';

async function seedProjects() {
  const db = await getDb();
  if (!db) {
    console.error('DB unavailable');
    process.exit(1);
  }

  // Clear existing projects
  await db.delete(projects);
  console.log('✓ Cleared existing projects');

  // Seed projects from my_full_data.sql
  const projectsData = [
    {
      titleAr: 'مصنع الألبان المتقدم',
      titleEn: 'Advanced Dairy Factory',
      descriptionAr: 'تصميم وتنفيذ نظام تهوية متكامل لمصنع ألبان بمساحة 50,000 متر مربع. يشمل النظام مراوح طرد مركزي عالية الكفاءة ووحدات معالجة هواء متقدمة تضمن جودة هواء عالية ومناخ مثالي لإنتاج الألبان.',
      descriptionEn: 'Design and implementation of integrated ventilation system for 50,000 sqm dairy factory. The system includes high-efficiency centrifugal fans and advanced air handling units ensuring high air quality and ideal climate for dairy production.',
      clientName: 'شركة الألبان السعودية',
      location: 'الرياض',
      category: 'industrial',
      imageUrl: '/images/blog/DSC01584.jpg',
      isFeatured: true,
      isActive: true,
      sortOrder: 1
    },
    {
      titleAr: 'مركز البيانات الرئيسي',
      titleEn: 'Main Data Center',
      descriptionAr: 'تركيب أنظمة تبريد دقيقة لمركز بيانات بسعة 500 خادم. يشمل النظام وحدات تكييف دقيقة ومراوح محورية عالية الأداء مع أنظمة مراقبة متقدمة للحفاظ على درجة حرارة مثالية للخوادم.',
      descriptionEn: 'Installation of precision cooling systems for 500-server data center. The system includes precision air conditioning units and high-performance axial fans with advanced monitoring systems to maintain ideal server temperatures.',
      clientName: 'شركة الاتصالات السعودية',
      location: 'جدة',
      category: 'technology',
      imageUrl: '/images/blog/ventilation-system.jpg',
      isFeatured: true,
      isActive: true,
      sortOrder: 2
    },
    {
      titleAr: 'مستشفى الملك فهد التخصصي',
      titleEn: 'King Fahd Specialist Hospital',
      descriptionAr: 'تجهيز غرف العمليات والعناية المركزة بأنظمة تهوية معقمة. يشمل النظام فلاتر HEPA ومراوح طرد مركزية معقمة وأنظمة مراقبة جودة الهواء لضمان بيئة آمنة ومعقمة.',
      descriptionEn: 'Equipping operating rooms and ICU with sterile ventilation systems. The system includes HEPA filters, sterile centrifugal fans, and air quality monitoring systems to ensure a safe and sterile environment.',
      clientName: 'وزارة الصحة',
      location: 'الدمام',
      category: 'healthcare',
      imageUrl: '/images/blog/industrial-air-quality(1).png',
      isFeatured: true,
      isActive: true,
      sortOrder: 3
    },
    {
      titleAr: 'مصنع البتروكيماويات',
      titleEn: 'Petrochemical Plant',
      descriptionAr: 'تصميم وتنفيذ أنظمة شفط الأبخرة والغازات الخطرة. يشمل النظام مراوح مقاومة للتآكل وأنظمة فلترة متقدمة ومراوح طرد مركزية عالية الضغط للتعامل مع المواد الكيميائية الخطرة.',
      descriptionEn: 'Design and implementation of hazardous vapor and gas extraction systems. The system includes corrosion-resistant fans, advanced filtration systems, and high-pressure centrifugal fans to handle hazardous chemical materials.',
      clientName: 'سابك',
      location: 'الجبيل',
      category: 'industrial',
      imageUrl: '/images/blog/smoke_extraction_system_diagram.png',
      isFeatured: false,
      isActive: true,
      sortOrder: 4
    },
    {
      titleAr: 'مجمع الأفنيوز التجاري',
      titleEn: 'Avenues Mall',
      descriptionAr: 'تركيب أنظمة تكييف مركزي لمجمع تجاري بمساحة 200,000 متر مربع. يشمل النظام وحدات تكييف مركزية ومراوح طرد مركزية وأنظمة توزيع هواء متقدمة لضمان راحة الزوار والمتسوقين.',
      descriptionEn: 'Installation of central air conditioning systems for 200,000 sqm commercial complex. The system includes central air conditioning units, centrifugal fans, and advanced air distribution systems to ensure visitor and shopper comfort.',
      clientName: 'مجموعة الفطيم',
      location: 'الرياض',
      category: 'commercial',
      imageUrl: '/images/blog/DSC09595.jpg',
      isFeatured: false,
      isActive: true,
      sortOrder: 5
    }
  ];

  for (const project of projectsData) {
    await db.insert(projects).values(project);
  }

  console.log('✅ Successfully seeded 5 projects from my_full_data.sql');
  console.log('Projects seeded:');
  projectsData.forEach((p, i) => {
    console.log(`${i + 1}. ${p.titleAr} (${p.titleEn})`);
  });

  process.exit(0);
}

seedProjects().catch(console.error);