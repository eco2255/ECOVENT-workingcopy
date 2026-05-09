import { Header, Footer } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowRight, Calendar, MapPin, Building2, Check } from "lucide-react";
import { Link, useParams } from "wouter";

// التعديل هنا في الـ Mock data مباشرة
const projectsData: Record<string, any> = {
  "data-center": {
    id: "data-center",
    name: "مجمع السيف التجاري",
    nameEn: "Al-Seif Commercial Complex",
    category: "تجاري",
    client: "شركة السيف التجارية",
    location: "الرياض",
    year: "2024",
    description: "توريد وتركيب نظام تحكم بالدخان ونظام ضغط السلالم والمصاعد وكذلك تهوية الباركينج عن طريق JETFAN",
    fullDescription: `توريد وتركيب نظام تحكم بالدخان ونظام ضغط السلالم والمصاعد وكذلك تهوية الباركينج عن طريق JETFAN.`,
    image: "/images/blog/حراج الكمبيوتر.png", // تأكد من وجود الصورة بهذا المسار
    scope: [
      "نظام تحكم بالدخان",
      "نظام ضغط السلالم",
      "نظام تحكم شامل",
      "نظام تهوية JETFAN",
      "توريد وتركيب عدد 20 مروحة",
      "اختبار وتشغيل النظام"
    ],
    challenges: [
      "ضيق المساحات والارتفاعات",
      "توزيع الهواء المتكافئ",
      "المبنى قائم وقديم"
    ],
    solutions: [
      "تعدد خيارات المراوح",
      "استخدام تقنية CFD",
      "استخدام الأنظمة الموجودة بكفاءة عالية جدا"
    ],
    results: [
      "تحقيق درجة حرارة ثابتة ضمن النطاق المطلوب",
      "تقليل استهلاك الطاقة",
      "رضا العميل الكامل عن الأداء"
    ],
    duration: "6 أشهر",
    value: "2.5 مليون ريال",
    images: ["/images/projects/data-center-1.jpg"]
  },
  "factory-ventilation": {
    id: "factory-ventilation",
    name: "مجمع الخير التجاري",
    nameEn: "Al-Khair Commercial Complex",
    category: "تجاري",
    client: "الشيخة هيا العجلان",
    location: "الرياض",
    year: "2024",
    description: "نظام تهوية متكامل بعدد 2 باركينج.",
    fullDescription: `مشروع شامل لنظام تهوية متكامل لعدد 2 باركينج في مجمع الخير 1 والربط بأنظمة الإنذار وأنظمة التحكم في مستويات أول أكسيد الكربون.`,
    image: "/images/blog/العجلان(1).png",
    scope: [
      "تهوية مركزية",
      "التحكم بأول أكسيد الكربون",
      "نظام تحكم بالمراوح",
      "توريد وتركيب عدد 8 مراوح تهوية 30,000CFM وأكثر"
    ],
    challenges: [
      "مشكلة في الارتفاعات والتنسيق بين الأنظمة",
      "كمية مجاري الهواء كبيرة جداً بالتصميم",
      "تقليل التكلفة"
    ],
    solutions: [
      "عمل مخطط تنفيذي احترافي منسق",
      "عمل نمذجة وتقليل الكميات بكفاءة عالية"
    ],
    results: [
      "تقليل استهلاك الطاقة",
      "الكفاءة في التصميم"
    ],
    duration: "8 أشهر",
    images: ["/images/projects/factory-1.jpg"]
  },
  "mall-hvac": {
    id: "mall-hvac",
    name: "برج سنام التجاري",
    nameEn: "Snam Commercial Tower",
    category: "تجاري",
    client: "شركة العدوان للتطوير العقاري",
    location: "الرياض",
    year: "2023",
    description: "نظام تكييف وتهوية متكامل لمركز تسوق بمساحة 50,000 متر مربع.",
    fullDescription: `مشروع ضخم لتوفير نظام تهوية متكامل للبرج يشمل أنظمة التحكم بالدخان وضغط السلالم والمصاعد وتهوية 4 باركينج.`,
    image: "/images/blog/برج سنام.png",
    scope: [
      "نظام التحكم بالدخان",
      "نظام ضغط السلالم",
      "نظام تهوية باركينج عن طريق مجاري الهواء",
      "نظام تحكم شامل",
      "توريد وتركيب عدد 18 مروحة",
      "اختبار وتشغيل النظام"
    ],
    challenges: [
      "ضيق المدة الزمنية المتاحة للتنفيذ",
      "ضيق المساحات والارتفاعات"
    ],
    solutions: [
      "تنفيذ المشروع في 50 يوم بفضل الفريق المتكامل",
      "تصميم مجاري الهواء بطريقة احترافية"
    ],
    results: [
      "تسليم المشروع في الموعد المحدد",
      "تركيب الأنظمة حسب الأكواد المحلية"
    ]
  }
};

export default function ProjectDetail() {
  const params = useParams();
  const projectId = params.id || "data-center";
  
  let project = projectsData[projectId];
  
  if (!project && !isNaN(Number(projectId))) {
    const idMap: Record<string, string> = {
      "1": "factory-ventilation",
      "2": "data-center",
      "3": "mall-hvac"
    };
    const mappedId = idMap[projectId];
    if (mappedId) {
      project = projectsData[mappedId];
    }
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-background" dir="rtl">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">المشروع غير موجود</h1>
            <Link href="/projects">
              <Button>
                <ArrowRight className="ml-2 w-4 h-4" />
                العودة إلى المشاريع
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background" dir="rtl">
      <Header />
      
      <main className="flex-grow">
        <section className="relative bg-gradient-to-l from-[#0a2540] to-[#1a4d7a] text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <Badge className="mb-4 bg-secondary text-white">{project.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                {project.name}
              </h1>
              <p className="text-xl text-white/90 mb-6">
                {project.nameEn}
              </p>
              <div className="flex flex-wrap gap-6 text-white/80 mb-8">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  <span>{project.client}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{project.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{project.year}</span>
                </div>
              </div>
              <p className="text-lg text-white/80 mb-8 max-w-2xl">
                {project.description}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-[400px] object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://placehold.co/1200x400/0a2540/ffffff?text=" + encodeURIComponent(project.name);
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-heading font-bold mb-6">نظرة عامة على المشروع</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground whitespace-pre-line mb-8">
                {project.fullDescription}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-heading font-bold mb-8">نطاق العمل</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.scope.map((item: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-6">التحديات</h3>
                  <div className="space-y-4">
                    {project.challenges.map((challenge: string, index: number) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <span className="text-foreground">{challenge}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-6">الحلول</h3>
                  <div className="space-y-4">
                    {project.solutions.map((solution: string, index: number) => (
                      <Card key={index} className="p-4 bg-secondary/5 border-secondary/20">
                        <div className="flex items-start gap-3">
                          <Check className="w-6 h-6 text-secondary flex-shrink-0" />
                          <span className="text-foreground">{solution}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-heading font-bold mb-8">النتائج والإنجازات</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.results.map((result: string, index: number) => (
                  <Card key={index} className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center flex-shrink-0">
                        <Check className="w-5 h-5" />
                      </div>
                      <span className="text-foreground font-medium">{result}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-l from-[#0a2540] to-[#1a4d7a] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">هل لديك مشروع مماثل؟</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/quote">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">طلب عرض سعر</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}