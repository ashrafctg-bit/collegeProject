import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import NoticeBoardSection from "@/components/home/NoticeBoardSection";
import { getHomeData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function NoticesPage() {
  const data = await getHomeData();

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
          titleEn="Official Notice Board"
          titleBn="দাপ্তরিক নোটিশ বোর্ড"
          subtitleEn="Filter circulars by department, inspect full notices, and download official PDF attachments."
          subtitleBn="বিভাগ অনুযায়ী নোটিশ ফিল্টার করুন, বিস্তারিত পড়ুন এবং অফিসিয়াল পিডিএফ ডাউনলোড করুন।"
          breadcrumbEn="Notice Board"
          breadcrumbBn="নোটিশ বোর্ড"
        />

        <NoticeBoardSection notices={data.notices} showViewAll={false} limit={0} />
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
