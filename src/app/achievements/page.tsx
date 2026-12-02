import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import AchievementsSection from "@/components/home/AchievementsSection";
import { getHomeData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function AchievementsPage() {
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
          titleEn="College Achievements & Honours"
          titleBn="কলেজের অর্জন ও সম্মাননা"
          subtitleEn="Complete archive of international, national, division, district, and institutional accolades."
          subtitleBn="আন্তর্জাতিক, জাতীয়, বিভাগীয়, জেলা ও প্রাতিষ্ঠানিক পর্যায়ে অর্জিত সকল সম্মাননা।"
          breadcrumbEn="Achievements"
          breadcrumbBn="অর্জনসমূহ"
        />

        <AchievementsSection
          achievements={data.achievements}
          showViewAll={false}
          limitPerCategory={0}
        />
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
