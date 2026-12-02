import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import AdmissionForm from "@/components/forms/AdmissionForm";
import { getHomeData } from "@/lib/cms";
import { CheckCircle, FileCheck2, GraduationCap, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdmissionPage() {
  const data = await getHomeData();

  const eligibility = [
    { group: "Science (English & Bangla Version)", gpa: "Minimum SSC GPA 4.50 (with Science background)" },
    { group: "Business Studies", gpa: "Minimum SSC GPA 3.75" },
    { group: "Humanities", gpa: "Minimum SSC GPA 3.25" },
    { group: "International Track", gpa: "Minimum SSC GPA 4.50 / O-Level equivalent + Assessment" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8FF]">
      <SiteHeader
        settings={data.settings}
        notices={data.notices}
        news={data.news}
        achievements={data.achievements}
      />

      <main className="flex-1">
        <PageBanner
          titleEn="Admissions 2026–2027"
          titleBn="ভর্তি তথ্য ২০২৬–২০২৭"
          subtitleEn="Join Evergreen International College — transparent merit-based admission, need & merit scholarships, and dedicated academic mentorship."
          subtitleBn="মেধাভিত্তিক স্বচ্ছ ভর্তি প্রক্রিয়া, বৃত্তি সুবিধা ও অভিজ্ঞ শিক্ষকমণ্ডলীর তত্ত্বাবধানে আপনার শিক্ষাজীবন শুরু করুন।"
          breadcrumbEn="Admission"
          breadcrumbBn="ভর্তি"
        />

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-white p-7 shadow-card border border-purple-100">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] mb-3">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-extrabold text-[#123B70]">
                  Eligibility Requirements
                </h2>
                <ul className="mt-4 space-y-3">
                  {eligibility.map((item) => (
                    <li
                      key={item.group}
                      className="rounded-xl bg-[#FAF8FF] p-3.5 border border-purple-100"
                    >
                      <span className="block text-sm font-bold text-[#123B70]">{item.group}</span>
                      <span className="text-xs text-slate-600">{item.gpa}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-navy-gradient p-7 text-white shadow-xl">
                <div className="flex items-center gap-2 text-[#F3D37A] font-bold text-sm mb-3">
                  <Sparkles className="h-4 w-4" />
                  <span>Required Documents</span>
                </div>
                <ul className="space-y-2.5 text-sm text-white/90">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#D9A441] shrink-0" />
                    SSC / O-Level Academic Transcript & Admit Card
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#D9A441] shrink-0" />
                    Testimonial from Previous Institution
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#D9A441] shrink-0" />
                    4 Passport-Size Photographs & Birth Certificate
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#D9A441] shrink-0" />
                    Guardian NID Copy
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Application Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-card border border-purple-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F1FF] text-[#7650D8]">
                    <FileCheck2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#123B70]">
                      Online Admission Inquiry & Pre-Registration
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Submit your details below; Admissions Office reviews applications daily.
                    </p>
                  </div>
                </div>

                <AdmissionForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
