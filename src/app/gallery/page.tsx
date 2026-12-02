import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import PageBanner from "@/components/layout/PageBanner";
import PhotoGallerySection from "@/components/home/PhotoGallerySection";
import VideoGallerySection from "@/components/home/VideoGallerySection";
import { getHomeData } from "@/lib/cms";
import { Compass } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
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
          titleEn="Campus Photo & Video Gallery"
          titleBn="ক্যাম্পাস ফটো ও ভিডিও গ্যালারি"
          subtitleEn="Visual highlights of Evergreen International College classrooms, libraries, laboratories, and campus events."
          subtitleBn="এভারগ্রিন ইন্টারন্যাশনাল কলেজের শ্রেণিকক্ষ, লাইব্রেরি, ল্যাব ও বিভিন্ন অনুষ্ঠানের স্থিরচিত্র ও ভিডিও।"
          breadcrumbEn="Gallery"
          breadcrumbBn="গ্যালারি"
        />

        <PhotoGallerySection photos={data.photos} showViewAll={false} />

        {/* All Photos Grid */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          <h3 className="text-xl font-extrabold text-[#123B70] mb-6">
            All Campus Photographs ({data.photos.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.photos.map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={photo.image_url}
                    alt={photo.title_en}
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <span className="inline-block rounded-full bg-[#F5F1FF] px-2.5 py-0.5 text-[11px] font-bold text-[#7650D8]">
                    {photo.category_en}
                  </span>
                  <h4 className="mt-1.5 font-bold text-[#123B70]">{photo.title_en}</h4>
                  <p className="mt-1 text-xs text-slate-600">{photo.caption_en}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div id="videos">
          <VideoGallerySection videos={data.videos} showViewAll={false} limit={0} />
        </div>

        {/* Virtual Campus Tour Highlight */}
        <section id="tour" className="bg-navy-gradient py-16 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <Compass className="mx-auto h-10 w-10 text-[#F3D37A] mb-3" />
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Virtual Campus Tour — Sector 11, Uttara, Dhaka
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
              Explore our sunlit academic wing, central digital library, STEM & Robotics Lab, and landscaped courtyard above. Physical campus visits are welcome Sunday through Thursday.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
