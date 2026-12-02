import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import AdmissionForm from "@/components/forms/AdmissionForm";
import { getHomeData } from "@/lib/cms";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const data = await getHomeData();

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
          titleEn="Contact Evergreen International College"
          titleBn="যোগাযোগ করুন"
          subtitleEn="Reach our administrative office, admissions counseling desk, or academic departments."
          subtitleBn="প্রশাসনিক কার্যালয়, ভর্তি পরামর্শ কেন্দ্র বা একাডেমিক বিভাগে যোগাযোগ করুন।"
          breadcrumbEn="Contact"
          breadcrumbBn="যোগাযোগ"
        />

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl bg-white p-7 shadow-card border border-purple-100 space-y-5">
                <h2 className="text-xl font-extrabold text-[#123B70]">
                  Official Contact Details
                </h2>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F1FF] text-[#7650D8]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-400">Campus Address</h3>
                    <p className="text-sm font-medium text-[#123B70] mt-0.5">
                      {data.settings.address_en}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-400">Phone</h3>
                    <p className="text-sm font-medium text-[#123B70] mt-0.5">{data.settings.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-400">Email</h3>
                    <p className="text-sm font-medium text-[#123B70] mt-0.5">{data.settings.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-400">Office Hours</h3>
                    <p className="text-sm font-medium text-[#123B70] mt-0.5">
                      {data.settings.office_hours_en}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-card border border-purple-100">
                <h2 className="text-xl font-extrabold text-[#123B70] mb-1">
                  Send an Inquiry / Message
                </h2>
                <p className="text-sm text-slate-500 mb-6">
                  Have a question about admissions, academics, or campus visits? Write to us below.
                </p>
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
