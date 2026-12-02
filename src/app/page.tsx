import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import HeroSlider from "@/components/home/HeroSlider";
import PromoCards from "@/components/home/PromoCards";
import PersonalitiesSection from "@/components/home/PersonalitiesSection";
import NoticeBoardSection from "@/components/home/NoticeBoardSection";
import NewsSection from "@/components/home/NewsSection";
import AchievementsSection from "@/components/home/AchievementsSection";
import PhotoGallerySection from "@/components/home/PhotoGallerySection";
import VideoGallerySection from "@/components/home/VideoGallerySection";
import { getHomeData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function HomePage() {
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
        <HeroSlider slides={data.heroSlides} settings={data.settings} />
        <PromoCards cards={data.promoCards} />
        <PersonalitiesSection personalities={data.personalities} />
        <NoticeBoardSection notices={data.notices} showViewAll limit={6} />
        <NewsSection news={data.news} />
        <AchievementsSection
          achievements={data.achievements}
          showViewAll
          limitPerCategory={2}
        />
        <PhotoGallerySection photos={data.photos} showViewAll />
        <VideoGallerySection videos={data.videos} showViewAll limit={3} />
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
