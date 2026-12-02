import {
  defaultAchievements,
  defaultHeroSlides,
  defaultHomeData,
  defaultNews,
  defaultNotices,
  defaultPersonalities,
  defaultPhotos,
  defaultPromoCards,
  defaultSettings,
  defaultVideos,
} from "@/data/default-content";
import {
  createServerSupabaseClient,
  isServerSupabaseConfigured,
} from "@/lib/supabase/server";
import type {
  AchievementItem,
  CollegeHomeData,
  GalleryPhoto,
  GalleryVideo,
  HeroSlide,
  NewsItem,
  NoticeItem,
  Personality,
  PromoCard,
  SiteSettings,
  VisitorStats,
} from "@/types/cms";

export async function getHomeData(): Promise<CollegeHomeData> {
  if (!isServerSupabaseConfigured()) {
    return defaultHomeData;
  }

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return defaultHomeData;

    const [
      settingsRes,
      slidesRes,
      cardsRes,
      personalitiesRes,
      noticesRes,
      newsRes,
      achievementsRes,
      photosRes,
      videosRes,
      visitorsRes,
    ] = await Promise.all([
      supabase.from("site_settings").select("*").limit(1).maybeSingle(),
      supabase
        .from("hero_slides")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("promo_cards")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("personalities")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("notices")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false }),
      supabase
        .from("news")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false }),
      supabase
        .from("achievements")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("gallery_photos")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("gallery_videos")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true }),
      supabase.from("visitor_stats").select("*").limit(1).maybeSingle(),
    ]);

    return {
      settings: (settingsRes.data as SiteSettings | null) || defaultSettings,
      heroSlides:
        slidesRes.data && slidesRes.data.length > 0
          ? (slidesRes.data as HeroSlide[])
          : defaultHeroSlides,
      promoCards:
        cardsRes.data && cardsRes.data.length > 0
          ? (cardsRes.data as PromoCard[])
          : defaultPromoCards,
      personalities:
        personalitiesRes.data && personalitiesRes.data.length > 0
          ? (personalitiesRes.data as Personality[])
          : defaultPersonalities,
      notices:
        noticesRes.data && noticesRes.data.length > 0
          ? (noticesRes.data as NoticeItem[])
          : defaultNotices,
      news:
        newsRes.data && newsRes.data.length > 0
          ? (newsRes.data as NewsItem[])
          : defaultNews,
      achievements:
        achievementsRes.data && achievementsRes.data.length > 0
          ? (achievementsRes.data as AchievementItem[])
          : defaultAchievements,
      photos:
        photosRes.data && photosRes.data.length > 0
          ? (photosRes.data as GalleryPhoto[])
          : defaultPhotos,
      videos:
        videosRes.data && videosRes.data.length > 0
          ? (videosRes.data as GalleryVideo[])
          : defaultVideos,
      visitors: (visitorsRes.data as VisitorStats | null) || defaultHomeData.visitors,
      isSupabaseConnected: true,
    };
  } catch {
    return defaultHomeData;
  }
}
