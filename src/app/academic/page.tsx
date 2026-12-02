import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import { getHomeData } from "@/lib/cms";
import { BookOpenCheck, CalendarDays, Cpu, FlaskConical, Globe2, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AcademicPage() {
  const data = await getHomeData();

  const streams = [
    {
      title: "Science Stream (English & Bangla Version)",
      subjects: "Physics, Chemistry, Higher Mathematics, Biology, ICT, English & Bangla",
      icon: FlaskConical,
      accent: "border-t-4 border-t-[#2563EB]",
    },
    {
      title: "Business Studies Stream",
      subjects: "Accounting, Finance & Banking, Business Organization, Economics, ICT",
      icon: BookOpenCheck,
      accent: "border-t-4 border-t-[#059669]",
    },
    {
      title: "Humanities & Social Sciences",
      subjects: "Economics, Civics & Good Governance, History, Logic, Sociology, ICT",
      icon: Globe2,
      accent: "border-t-4 border-t-[#7650D8]",
    },
  ];

  const calendarEvents = [
    { date: "Dec 14, 2026", event: "Winter Semester Final Examinations Commence", type: "Examination" },
    { date: "Dec 16, 2026", event: "Victory Day Ceremony & Cultural Tribute", type: "National Day" },
    { date: "Dec 22, 2026", event: "Annual Science, Robotics & Math Olympiad", type: "Co-Curricular" },
    { date: "Jan 10, 2027", event: "New Session Orientation & Welcome Assembly", type: "Academic" },
    { date: "Feb 21, 2027", event: "International Mother Language Day Literary Meet", type: "Cultural" },
  ];

  const clubs = [
    { name: "Evergreen Robotics & AI Club", desc: "Arduino, autonomous bots, 3D printing, and national tech competitions." },
    { name: "EIC Debating Society", desc: "Parliamentary debate in both English and Bangla across inter-college tournaments." },
    { name: "Science & Olympiad Circle", desc: "Weekly mentorship for Math, Physics, Chemistry, and Informatics Olympiads." },
    { name: "Photography & Media Guild", desc: "Campus journalism, documentary filmmaking, and annual exhibition." },
    { name: "Green Campus Eco Club", desc: "Tree plantation, solar literacy, and zero-plastic campus campaigns." },
    { name: "Social Welfare & Blood Donors", desc: "Community service, relief drives, and peer mentoring." },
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
          titleEn="Academic Programs, Calendar & Clubs"
          titleBn="একাডেমিক কার্যক্রম, ক্যালেন্ডার ও ক্লাবসমূহ"
          subtitleEn="Structured Higher Secondary education complemented by olympiad coaching, laboratories, and student societies."
          subtitleBn="বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক শাখার পাশাপাশি আধুনিক ল্যাব, অলিম্পিয়াড প্রস্তুতি ও সৃজনশীল ক্লাব কার্যক্রম।"
          breadcrumbEn="Academic"
          breadcrumbBn="একাডেমিক"
        />

        {/* Programs */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B70] mb-8">
            Academic Streams & Curriculum
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {streams.map((stream) => {
              const Icon = stream.icon;
              return (
                <div
                  key={stream.title}
                  className={`rounded-2xl bg-white p-6 shadow-card border border-slate-200 ${stream.accent}`}
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F1FF] text-[#7650D8]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#123B70]">{stream.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{stream.subjects}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Academic Calendar */}
        <section id="calendar" className="bg-[#F5F1FF] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#059669] text-white shadow">
                <CalendarDays className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B70]">
                  Academic Calendar & Upcoming Events
                </h2>
                <p className="text-sm text-slate-600">Key institutional dates for 2026–2027</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white shadow-card border border-purple-100 divide-y divide-slate-100 overflow-hidden">
              {calendarEvents.map((item) => (
                <div
                  key={item.event}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="rounded-xl bg-[#123B70] px-3.5 py-1.5 text-xs font-bold text-[#F3D37A] shrink-0">
                      {item.date}
                    </span>
                    <span className="font-semibold text-[#123B70] text-sm sm:text-base">
                      {item.event}
                    </span>
                  </div>
                  <span className="self-start sm:self-auto rounded-full bg-[#F5F1FF] px-3 py-1 text-xs font-bold text-[#7650D8]">
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Student Clubs */}
        <section id="clubs" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7650D8] to-[#4778D8] text-white shadow">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B70]">
                Student Clubs & Co-Curricular Societies
              </h2>
              <p className="text-sm text-slate-600">Leadership, innovation, arts, and service</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club) => (
              <div
                key={club.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover:shadow-card-hover transition-all"
              >
                <Cpu className="h-6 w-6 text-[#2563EB] mb-3" />
                <h3 className="text-base font-bold text-[#123B70]">{club.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{club.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
