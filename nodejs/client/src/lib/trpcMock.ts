const sampleUser = {
  id: "admin",
  username: "admin",
  name: "مشرف النظام",
  email: "admin@ecovent.sa",
};

const sampleProducts = [
  {
    id: 1,
    nameAr: "مراوح طرد مركزي",
    nameEn: "Centrifugal Fans",
    descriptionAr: "مراوح طرد مركزي متينة وموثوقة للاستخدام الصناعي.",
    descriptionEn: "High-performance centrifugal fans for industrial applications.",
    category: "industrial",
    imageUrl: "/images/blog/44.png",
    specifications: JSON.stringify({
      "معدل التدفق": "حتى 52,000 م³/ساعة",
      "الضغط": "حتى 2,500 باسكال",
      "درجة الحرارة": "حتى 400°C",
      "المواد": "فولاذ كربوني"
    }),
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 2,
    nameAr: "مراوح محورية صناعية",
    nameEn: "Industrial Axial Fans",
    descriptionAr: "مراوح محورية قوية للتهوية العامة والتبريد.",
    descriptionEn: "Axial fans for large-scale ventilation and cooling.",
    category: "industrial",
    imageUrl: "/images/blog/c66.png",
    specifications: JSON.stringify({
      "معدل التدفق": "حتى 184,000 م³/ساعة",
      "الضغط": "حتى 800 باسكال",
      "القطر": "حتى 1,600 مم",
      "الكفاءة": "حتى 85%"
    }),
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 3,
    nameAr: "فلاتر هواء صناعية",
    nameEn: "Industrial Air Filters",
    descriptionAr: "أنظمة تنقية الهواء لحماية المصانع من الجسيمات والملوثات.",
    descriptionEn: "Clean air filters for industrial environments.",
    category: "filtration",
    imageUrl: "/images/blog/air.jpeg",
    specifications: JSON.stringify({
      "الكفاءة": "99.97%",
      "الفئة": "HEPA",
      "الأبعاد": "مخصصة",
      "العمر الافتراضي": "حتى 12 شهر"
    }),
    sortOrder: 3,
    isActive: true,
  },
];

const sampleProjects = [
  {
    id: 1,
    titleAr: "مشروع تهوية لمصنع صناعي",
    titleEn: "Industrial Ventilation System",
    descriptionAr: "نظام تهوية متقدم لمصنع إنتاجي كبير في الرياض.",
    descriptionEn: "A complete ventilation solution for a large industrial factory.",
    clientName: "شركة الريادة للصناعات",
    location: "الرياض",
    category: "industrial",
    imageUrl: "/images/blog/last66.png",
    completionDate: "2024-10-01",
    isFeatured: true,
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 2,
    titleAr: "تهوية مخزن لوجستي",
    titleEn: "Logistics Warehouse Ventilation",
    descriptionAr: "تصميم وتركيب نظام تهوية لمخزن لوجستي بالغ تجربة عالية.",
    descriptionEn: "Warehouse ventilation design and installation for logistics.",
    clientName: "المستودعات المتحدة",
    location: "جدة",
    category: "commercial",
    imageUrl: "/images/blog/55.png",
    completionDate: "2024-08-15",
    isFeatured: false,
    sortOrder: 2,
    isActive: true,
  },
];

const sampleServices = [
  {
    id: 1,
    titleAr: "تصميم الأنظمة",
    titleEn: "System Design",
    descriptionAr: "دراسة وتصميم حلول تهوية متكاملة حسب متطلبات المشروع.",
    descriptionEn: "Engineering design for custom ventilation systems.",
    icon: "design",
    features: "تحليل متطلبات، رسومات تنفيذية، مواصفات فنية",
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 2,
    titleAr: "توريد المراوح",
    titleEn: "Fan Supply",
    descriptionAr: "توريد مراوح صناعية عالية الكفاءة مع ضمان جودة.",
    descriptionEn: "Supply of high-quality industrial fans.",
    icon: "fan",
    features: "مراوح محورية، مراوح طاردة، وحدات متكاملة",
    sortOrder: 2,
    isActive: true,
  },
];

const sampleBlogArticles = [
  {
    id: 1,
    slug: "industrial-ventilation-best-practices",
    titleAr: "أفضل ممارسات التهوية الصناعية",
    titleEn: "Industrial Ventilation Best Practices",
    excerptAr: "كيف تحافظ على جودة الهواء وأداء الأنظمة في المنشآت الصناعية.",
    excerptEn: "How to keep air quality and system performance optimal.",
    contentAr: "محتوى تجريبي لمقال حول أفضل ممارسات التهوية الصناعية.",
    contentEn: "Mock content for an article about industrial ventilation best practices.",
    featuredImage: "/images/blog/45.png",
    category: "industrial",
    tags: "تهوية,صناعة",
    metaDescriptionAr: "مقال عن أفضل ممارسات التهوية الصناعية.",
    metaDescriptionEn: "Article about industrial ventilation best practices.",
    isPublished: true,
    publishedAt: new Date().toISOString(),
    viewCount: 328,
  },
  {
    id: 2,
    slug: "energy-efficient-fan-solutions",
    titleAr: "حلول مراوح موفرة للطاقة",
    titleEn: "Energy Efficient Fan Solutions",
    excerptAr: "أفكار لتقليل استهلاك الطاقة في أنظمة التهوية.",
    excerptEn: "Ideas for lowering energy use in ventilation systems.",
    contentAr: "محتوى تجريبي لمقال حول حلول مراوح موفرة للطاقة.",
    contentEn: "Mock content for an article about energy-efficient fan solutions.",
    featuredImage: "/images/blog/air.jpeg",
    category: "efficiency",
    tags: "طاقة,كفاءة",
    metaDescriptionAr: "مقال عن حلول مراوح موفرة للطاقة.",
    metaDescriptionEn: "Article about energy-efficient fan solutions.",
    isPublished: true,
    publishedAt: new Date().toISOString(),
    viewCount: 179,
  },
];

const sampleContacts = [
  {
    id: 1,
    name: "عبدالله السعيد",
    email: "abdullah@example.com",
    phone: "+966500000001",
    company: "شركة البناء المتقدمة",
    subject: "طلب استشارة نظام تهوية",
    message: "نرغب في تركيب نظام تهوية لمستودع جديد.",
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  },
];

const sampleQuotes = [
  {
    id: 1,
    name: "سارة محمد",
    email: "sarah@example.com",
    phone: "+966500000002",
    company: "مصنع السلام",
    projectType: "تهوية склад",
    projectDetails: "نحتاج نظام تهوية متكامل لمستودع المنتجات الغذائية.",
    budget: "200,000 ريال",
    timeline: "3 أشهر",
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  },
];

const sampleSettings = [
  { key: "siteTitle", value: "ECOVENT", description: "عنوان الموقع" },
  { key: "contactEmail", value: "info@ecovent.sa", description: "البريد الإلكتروني للدعم" },
];

const createResponse = (payload: unknown) => {
  return new Response(JSON.stringify(payload), {
    headers: { "Content-Type": "application/json" },
  });
};

const toBatchArray = (rawInput: unknown) => {
  if (Array.isArray(rawInput)) return rawInput;
  if (rawInput && typeof rawInput === "object") {
    const numericKeys = Object.keys(rawInput).filter((key) => /^\d+$/.test(key));
    if (numericKeys.length === Object.keys(rawInput).length) {
      return numericKeys
        .sort((a, b) => Number(a) - Number(b))
        .map((key) => (rawInput as Record<string, unknown>)[key]);
    }
  }
  return [rawInput];
};

const getFallbackData = (path: string, input: unknown) => {
  switch (path) {
    case "auth.me":
      return sampleUser;
    case "auth.login":
      return { success: true };
    case "auth.logout":
      return { success: true };
    case "products.list":
      return sampleProducts;
    case "projects.list":
      return sampleProjects;
    case "projects.featured":
      return sampleProjects.filter((project) => project.isFeatured);
    case "services.list":
      return sampleServices;
    case "blog.list":
      if (input && typeof input === "object" && "isPublished" in input) {
        return sampleBlogArticles.filter((article) => {
          if (input && typeof input === "object" && (input as any).isPublished === true) return article.isPublished;
          return true;
        });
      }
      return sampleBlogArticles;
    case "blog.getBySlug":
      return sampleBlogArticles.find(
        (article) => article.slug === (input as any)?.slug
      );
    case "contact.submit":
      return { success: true, message: "تم إرسال رسالتك بنجاح" };
    case "quote.submit":
      return { success: true, message: "تم إرسال طلب عرض السعر بنجاح" };
    case "admin.blog.list":
      return sampleBlogArticles;
    case "admin.products.list":
      return sampleProducts;
    case "admin.projects.list":
      return sampleProjects;
    case "admin.services.list":
      return sampleServices;
    case "admin.contacts.list":
      return sampleContacts;
    case "admin.quotes.list":
      return sampleQuotes;
    case "admin.settings.list":
      return sampleSettings;
    case "admin.settings.get":
      return sampleSettings.find((item) => item.key === (input as any)?.key) ?? null;
    case "admin.upload":
      return { success: true, url: sampleProducts[0]?.imageUrl ?? "/images/blog/44.png" };
    case "admin.images.upload":
      return { success: true, imageUrl: sampleProducts[0]?.imageUrl ?? "/images/blog/44.png" };
    case "admin.images.delete":
      return { success: true };
    case "admin.products.create":
    case "admin.products.update":
    case "admin.products.delete":
    case "admin.projects.create":
    case "admin.projects.update":
    case "admin.projects.delete":
    case "admin.services.create":
    case "admin.services.update":
    case "admin.services.delete":
    case "admin.contacts.updateStatus":
    case "admin.contacts.delete":
    case "admin.quotes.updateStatus":
    case "admin.quotes.delete":
    case "admin.settings.upsert":
    case "admin.blog.create":
    case "admin.blog.update":
    case "admin.blog.delete":
      return { success: true };
    default:
      return null;
  }
};

const parseTrpcInput = async (request: Request, url: URL) => {
  const urlInput = url.searchParams.get("input");
  if (urlInput) {
    try {
      return JSON.parse(urlInput);
    } catch {
      return undefined;
    }
  }

  if (request.method !== "GET") {
    const bodyText = await request.clone().text();
    if (bodyText) {
      try {
        return JSON.parse(bodyText);
      } catch {
        return undefined;
      }
    }
  }

  return undefined;
};

const normalizeTrpcPath = (pathname: string) => {
  const apiPrefix = "/api/trpc";
  if (!pathname.startsWith(apiPrefix)) return null;
  return pathname.slice(apiPrefix.length).replace(/^\/+/, "");
};

export async function fetchWithTrpcFallback(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const request = new Request(input, init);
  const isTrpcEndpoint = request.url.includes("/api/trpc");

  if (!isTrpcEndpoint) {
    return globalThis.fetch(request);
  }

  try {
    const response = await globalThis.fetch(request, {
      ...(init ?? {}),
      credentials: "include",
    });

    const contentType = response.headers.get("content-type") ?? "";
    if (response.ok && contentType.includes("application/json")) {
      return response;
    }

    const fallbackResponse = await getTrpcFallbackResponse(request);
    return fallbackResponse ?? response;
  } catch (error) {
    const fallbackResponse = await getTrpcFallbackResponse(request);
    if (fallbackResponse) return fallbackResponse;
    throw error;
  }
}

const getTrpcFallbackResponse = async (request: Request): Promise<Response | null> => {
  const url = new URL(request.url);
  const normalizedPath = normalizeTrpcPath(url.pathname);
  if (!normalizedPath) return null;

  const rawInput = await parseTrpcInput(request, url);
  const pathParts = normalizedPath.split(",");
  const fallbackItems = pathParts.map((path, index) => {
    const input = pathParts.length > 1 ? toBatchArray(rawInput)[index] : rawInput;
    const value = getFallbackData(path, input);
    return value !== null ? { result: { type: "data", data: value } } : null;
  });

  if (fallbackItems.some((item) => item === null)) {
    return null;
  }

  if (pathParts.length > 1) {
    return createResponse(fallbackItems);
  }

  return createResponse(fallbackItems[0]);
};
