import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import { getHomeData } from "@/lib/cms";
import { ArrowRight, Calendar } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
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
          titleEn="News & Announcements"
          titleBn="সংবাদ ও ঘোষণা"
          subtitleEn="Stay updated with campus stories, academic achievements, workshops, and events."
          subtitleBn="ক্যাম্পাসের সাম্প্রতিক আয়োজন, অর্জন, কর্মশালা এবং গুরুত্বপূর্ণ সংবাদসমূহ।"
          breadcrumbEn="News"
          breadcrumbBn="সংবাদ"
        />

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {data.news.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card border border-purple-100 hover:shadow-card-hover transition-all"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img
                    src={item.image_url}
                    alt={item.title_en}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                    <span className="rounded-full bg-[#F5F1FF] px-3 py-0.5 font-bold text-[#7650D8]">
                      {item.category_en}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.published_at}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#123B70] group-hover:text-[#7650D8] transition-colors">
                    {item.title_en}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3 flex-1">
                    {item.excerpt_en}
                  </p>
                  <Link
                    href={`/news/${item.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#7650D8]"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
