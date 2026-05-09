// Static fallback data extracted from the database
export const staticProducts = [
  {
    id: 1,
    nameAr: 'مراوح الطرد المركزي',
    nameEn: 'Centrifugal Fans',
    descriptionAr:
      'مراوح طرد مركزي عالية الكفاءة مصممة للتطبيقات الصناعية الثقيلة. توفر تدفق هواء قوي ومستقر مع مستويات ضوضاء منخفضة.',
    descriptionEn:
      'High-efficiency centrifugal fans designed for heavy industrial applications. Provides strong and stable airflow with low noise levels.',
    category: 'industrial',
    imageUrl: null,
    specifications: JSON.stringify({
      'معدل التدفق': '1,000 - 50,000 م³/ساعة',
      'الضغط': 'حتى 3,000 باسكال',
      'درجة الحرارة': '-20 إلى +400 درجة مئوية',
      'المواد': 'فولاذ كربوني / ستانلس ستيل',
    }),
  },
  {
    id: 2,
    nameAr: 'مراوح محورية صناعية',
    nameEn: 'Industrial Axial Fans',
    descriptionAr: 'مراوح محورية قوية للتهوية العامة والتبريد. مثالية للمستودعات والمصانع الكبيرة.',
    descriptionEn:
      'Powerful axial fans for general ventilation and cooling. Ideal for large warehouses and factories.',
    category: 'industrial',
    imageUrl: null,
    specifications: JSON.stringify({
      'معدل التدفق': '5,000 - 200,000 م³/ساعة',
      'الضغط': 'حتى 1,500 باسكال',
      'القطر': '400 - 2,000 مم',
      'الكفاءة': 'حتى 85%',
    }),
  },
  {
    id: 3,
    nameAr: 'وحدات معالجة الهواء',
    nameEn: 'Air Handling Units',
    descriptionAr:
      'وحدات معالجة هواء متكاملة للتحكم في جودة الهواء ودرجة الحرارة والرطوبة في المباني الكبيرة.',
    descriptionEn:
      'Integrated air handling units for controlling air quality, temperature and humidity in large buildings.',
    category: 'hvac',
    imageUrl: null,
    specifications: JSON.stringify({
      'السعة': '1,000 - 100,000 م³/ساعة',
      'التبريد': 'حتى 500 كيلوواط',
      'التدفئة': 'حتى 300 كيلوواط',
      'الترشيح': 'G4 - H14',
    }),
  },
  {
    id: 4,
    nameAr: 'مراوح السقف',
    nameEn: 'Roof Fans',
    descriptionAr:
      'مراوح سقف مقاومة للعوامل الجوية للتهوية الطبيعية والميكانيكية للمباني الصناعية والتجارية.',
    descriptionEn:
      'Weather-resistant roof fans for natural and mechanical ventilation of industrial and commercial buildings.',
    category: 'commercial',
    imageUrl: null,
    specifications: JSON.stringify({
      'معدل التدفق': '500 - 30,000 م³/ساعة',
      'الحماية': 'IP55',
      'المواد': 'ألومنيوم مطلي',
      'الضمان': '5 سنوات',
    }),
  },
  {
    id: 5,
    nameAr: 'أنظمة شفط الدخان',
    nameEn: 'Smoke Extraction Systems',
    descriptionAr:
      'أنظمة شفط دخان متقدمة للسلامة من الحرائق، معتمدة وفق المعايير الدولية.',
    descriptionEn:
      'Advanced smoke extraction systems for fire safety, certified according to international standards.',
    category: 'safety',
    imageUrl: null,
    specifications: JSON.stringify({
      'درجة الحرارة': 'حتى 400°C لمدة 2 ساعة',
      'الاعتماد': 'EN 12101-3',
      'التحكم': 'أوتوماتيكي / يدوي',
      'التكامل': 'مع أنظمة إنذار الحريق',
    }),
  },
  {
    id: 6,
    nameAr: 'فلاتر الهواء الصناعية',
    nameEn: 'Industrial Air Filters',
    descriptionAr: 'فلاتر هواء عالية الكفاءة لتنقية الهواء من الجسيمات والملوثات في البيئات الصناعية.',
    descriptionEn:
      'High-efficiency air filters for purifying air from particles and pollutants in industrial environments.',
    category: 'filtration',
    imageUrl: null,
    specifications: JSON.stringify({
      'الكفاءة': '85% - 99.995%',
      'الفئة': 'G4 - U17',
      'الأبعاد': 'مخصصة',
      'العمر الافتراضي': '6-24 شهر',
    }),
  },
];

export const staticProjects = [
  {
    id: 1,
    titleAr: 'مصنع الألبان المتقدم',
    titleEn: 'Advanced Dairy Factory',
    descriptionAr:
      'تصميم وتنفيذ نظام تهوية متكامل لمصنع ألبان بمساحة 50,000 متر مربع.',
    descriptionEn: 'Design and implementation of integrated ventilation system for 50,000 sqm dairy factory.',
    clientName: 'شركة الألبان السعودية',
    location: 'الرياض',
    imageUrl: null,
    galleryImages: null,
    category: 'industrial',
    isActive: true,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: 2,
    titleAr: 'مركز البيانات الرئيسي',
    titleEn: 'Main Data Center',
    descriptionAr: 'تركيب أنظمة تبريد دقيقة لمركز بيانات بسعة 500 خادم.',
    descriptionEn: 'Installation of precision cooling systems for 500-server data center.',
    clientName: 'شركة الاتصالات السعودية',
    location: 'جدة',
    imageUrl: null,
    galleryImages: null,
    category: 'technology',
    isActive: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: 3,
    titleAr: 'مستشفى الملك فهد التخصصي',
    titleEn: 'King Fahd Specialist Hospital',
    descriptionAr: 'تجهيز غرف العمليات والعناية المركزة بأنظمة تهوية معقمة.',
    descriptionEn: 'Equipping operating rooms and ICU with sterile ventilation systems.',
    clientName: 'وزارة الصحة',
    location: 'الدمام',
    imageUrl: null,
    galleryImages: null,
    category: 'healthcare',
    isActive: true,
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: 4,
    titleAr: 'مصنع البتروكيماويات',
    titleEn: 'Petrochemical Plant',
    descriptionAr: 'تصميم وتنفيذ أنظمة شفط الأبخرة والغازات الخطرة.',
    descriptionEn: 'Design and implementation of hazardous vapor and gas extraction systems.',
    clientName: 'سابك',
    location: 'الجبيل',
    imageUrl: null,
    galleryImages: null,
    category: 'industrial',
    isActive: true,
    isFeatured: false,
    sortOrder: 4,
  },
  {
    id: 5,
    titleAr: 'مجمع الأفنيوز التجاري',
    titleEn: 'Avenues Mall',
    descriptionAr: 'تركيب أنظمة تكييف مركزي لمجمع تجاري بمساحة 200,000 متر مربع.',
    descriptionEn: 'Installation of central air conditioning systems for 200,000 sqm commercial complex.',
    clientName: 'مجموعة الفطيم',
    location: 'الرياض',
    imageUrl: null,
    galleryImages: null,
    category: 'commercial',
    isActive: true,
    isFeatured: false,
    sortOrder: 5,
  },
];

export default { staticProducts, staticProjects };
