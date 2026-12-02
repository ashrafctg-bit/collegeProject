import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import { getHomeData } from "@/lib/cms";
import { BookOpen, Building2, Compass, ShieldCheck, Sparkles, Target } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const data = await getHomeData();

  const highlights = [
    {
      icon: BookOpen,
      title: "Dual-Medium Academic Excellence",
      desc: "Structured English and Bangla version streams aligned with national and international benchmarks.",
      color: "bg-blue-50 text-[#2563EB]",
    },
    {
      icon: Sparkles,
      title: "STEM & Robotics Laboratories",
      desc: "Modern Physics, Chemistry, Biology, and Robotics labs designed for inquiry-based experiments.",
      color: "bg-purple-50 text-[#7650D8]",
    },
    {
      icon: Building2,
      title: "Digital Library & Smart Classrooms",
      desc: "Multimedia-equipped classrooms and a 15,000+ volume central library with digital research stations.",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: ShieldCheck,
      title: "Safe, Green & Disciplined Campus",
      desc: "24/7 campus security, eco-friendly landscaping, medical bay, and dedicated student counseling.",
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader
        settings={data.settings}
        notices={data.notices}
        news={data.news}
        achievements={data.achievements}
      />

      <main className="flex-1">
        <PageBanner
          titleEn="About Evergreen International College"
          titleBn="এভারগ্রিন ইন্টারন্যাশনাল কলেজ পরিচিতি"
          subtitleEn="Established in Bangladesh with a mission to cultivate intellectual curiosity, ethical leadership, and global readiness."
          subtitleBn="জ্ঞান, উৎকর্ষ ও ভবিষ্যতের পথে শিক্ষার্থীদের নৈতিক ও মেধাবী নেতৃত্ব হিসেবে গড়ে তোলার অঙ্গীকার।"
          breadcrumbEn="About"
          breadcrumbBn="পরিচিতি"
        />

        {/* At a Glance */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="overflow-hidden rounded-3xl shadow-2xl border border-slate-100">
              <img
                src="/images/hero/campus-main.jpg"
                alt="Evergreen International College Campus"
                className="h-80 sm:h-96 w-full object-cover"
              />
            </div>

            <div>
              <span className="inline-block rounded-full bg-[#F5F1FF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#7650D8]">
                {data.settings.tagline_en}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#123B70]">
                Empowering Scholars Since {data.settings.established_year}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Evergreen International College (EIC) stands as a forward-looking educational institution in Bangladesh committed to holistic academic distinction. Combining rigorous board curriculum preparation with 21st-century STEM innovation, critical thinking, and character education, EIC prepares young minds for leading national and international universities.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#F5F1FF] p-4 text-center">
                  <span className="block text-2xl font-extrabold text-[#7650D8]">99.4%</span>
                  <span className="text-xs font-semibold text-slate-600">Board Pass Rate</span>
                </div>
                <div className="rounded-2xl bg-blue-50 p-4 text-center">
                  <span className="block text-2xl font-extrabold text-[#2563EB]">18:1</span>
                  <span className="text-xs font-semibold text-slate-600">Student-Faculty Ratio</span>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4 text-center">
                  <span className="block text-2xl font-extrabold text-[#B88424]">12+</span>
                  <span className="text-xs font-semibold text-slate-600">Active Clubs</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section id="mission" className="bg-[#F5F1FF] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-white p-8 shadow-card border border-purple-100">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7650D8] to-[#4778D8] text-white">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#123B70]">Our Mission</h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                To deliver student-centered, ethical, and technology-enabled higher secondary education that nurtures analytical competence, bilingual fluency, social responsibility, and lifelong curiosity.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-card border border-purple-100">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#123B70] text-[#F3D37A]">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#123B70]">Our Vision</h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                To be recognized among Bangladesh&apos;s premier colleges where every graduate embodies Knowledge, Excellence, and Future-ready leadership grounded in integrity and compassion.
              </p>
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section id="facilities" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B70] text-center mb-10">
            Campus & Academic Facilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:-translate-y-1 transition-all"
                >
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#123B70]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
