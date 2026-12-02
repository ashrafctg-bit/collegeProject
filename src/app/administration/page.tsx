import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import PersonalitiesSection from "@/components/home/PersonalitiesSection";
import { getHomeData } from "@/lib/cms";
import { Building, Users2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdministrationPage() {
  const data = await getHomeData();

  const departments = [
    { name: "Department of Physics & Applied Science", head: "[Faculty Head — Placeholder]", facultyCount: 8 },
    { name: "Department of Chemistry", head: "[Faculty Head — Placeholder]", facultyCount: 7 },
    { name: "Department of Mathematics & ICT", head: "[Faculty Head — Placeholder]", facultyCount: 9 },
    { name: "Department of Biology", head: "[Faculty Head — Placeholder]", facultyCount: 6 },
    { name: "Department of Business Studies & Economics", head: "[Faculty Head — Placeholder]", facultyCount: 8 },
    { name: "Department of English & Bangla Literature", head: "[Faculty Head — Placeholder]", facultyCount: 10 },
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
          titleEn="College Administration & Leadership"
          titleBn="কলেজ প্রশাসন ও পরিচালনা পর্ষদ"
          subtitleEn="Dedicated academic governance ensuring transparency, faculty mentorship, and student welfare."
          subtitleBn="স্বচ্ছতা, একাডেমিক শৃঙ্খলা ও শিক্ষার্থী কল্যাণ নিশ্চিতকারী নিবেদিতপ্রাণ প্রশাসন।"
          breadcrumbEn="Administration"
          breadcrumbBn="প্রশাসন"
        />

        <PersonalitiesSection personalities={data.personalities} />

        <section id="faculty" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F1FF] text-[#7650D8]">
              <Building className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[#123B70]">
                Academic Departments & Faculty Directory
              </h2>
              <p className="text-sm text-slate-500">
                Departmental heads use placeholder labels until authentic faculty roster data is added.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <div
                key={dept.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
              >
                <h3 className="text-base font-bold text-[#123B70]">{dept.name}</h3>
                <p className="mt-2 text-xs font-medium text-[#7650D8]">{dept.head}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                  <Users2 className="h-4 w-4 text-[#D9A441]" />
                  <span>{dept.facultyCount} Academic Faculty Members</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
