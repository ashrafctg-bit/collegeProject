export type Language = "en" | "bn";

export interface SiteSettings {
  id: string;
  college_name_en: string;
  college_name_bn: string;
  short_name: string;
  eiin_number: string;
  established_year: string;
  tagline_en: string;
  tagline_bn: string;
  hero_quote_en: string;
  hero_quote_bn: string;
  logo_url: string;
  phone: string;
  email: string;
  address_en: string;
  address_bn: string;
  office_hours_en: string;
  office_hours_bn: string;
  facebook_url: string;
  youtube_url: string;
  admission_open: boolean;
  admission_banner_en: string;
  admission_banner_bn: string;
  copyright_en: string;
  copyright_bn: string;
}

export interface HeroSlide {
  id: string;
  title_en: string;
  title_bn: string;
  subtitle_en: string;
  subtitle_bn: string;
  quote_en: string;
  quote_bn: string;
  image_url: string;
  cta_primary_label_en: string;
  cta_primary_label_bn: string;
  cta_primary_href: string;
  cta_secondary_label_en: string;
  cta_secondary_label_bn: string;
  cta_secondary_href: string;
  sort_order: number;
  is_active: boolean;
}

export interface PromoCard {
  id: string;
  slug: string;
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  button_label_en: string;
  button_label_bn: string;
  href: string;
  image_url: string;
  accent_color: string;
  overlay_from: string;
  overlay_to: string;
  icon_name: string;
  sort_order: number;
  is_active: boolean;
}

export interface Personality {
  id: string;
  role_key: "founder" | "chairman" | "principal" | "vice_principal" | string;
  name_en: string;
  name_bn: string;
  designation_en: string;
  designation_bn: string;
  bio_en: string;
  bio_bn: string;
  message_en: string;
  message_bn: string;
  photo_url: string | null;
  card_theme: "navy" | "crimson" | "cyan" | "emerald";
  is_placeholder: boolean;
  sort_order: number;
  is_active: boolean;
}

export type NoticeCategory =
  | "Academic"
  | "Admission"
  | "Examination"
  | "Administration"
  | "Events";

export interface NoticeItem {
  id: string;
  title_en: string;
  title_bn: string;
  summary_en: string;
  summary_bn: string;
  content_en: string;
  content_bn: string;
  category: NoticeCategory;
  published_at: string;
  is_important: boolean;
  pdf_url: string | null;
  pdf_filename: string | null;
  is_published: boolean;
}

export interface NewsItem {
  id: string;
  slug: string;
  title_en: string;
  title_bn: string;
  category_en: string;
  category_bn: string;
  excerpt_en: string;
  excerpt_bn: string;
  content_en: string;
  content_bn: string;
  image_url: string;
  published_at: string;
  is_featured: boolean;
  is_published: boolean;
}

export type AchievementLevel =
  | "international"
  | "national"
  | "division"
  | "district"
  | "other";

export interface AchievementItem {
  id: string;
  level: AchievementLevel;
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  recipient_en: string;
  recipient_bn: string;
  achievement_date: string;
  certificate_url: string;
  sort_order: number;
  is_published: boolean;
}

export interface GalleryPhoto {
  id: string;
  title_en: string;
  title_bn: string;
  category_en: string;
  category_bn: string;
  caption_en: string;
  caption_bn: string;
  image_url: string;
  sort_order: number;
  is_published: boolean;
}

export interface GalleryVideo {
  id: string;
  title_en: string;
  title_bn: string;
  description_en: string;
  description_bn: string;
  video_type: "youtube" | "upload";
  video_url: string;
  thumbnail_url: string;
  duration: string;
  sort_order: number;
  is_published: boolean;
}

export interface VisitorStats {
  total_count: number;
  monthly_count: number;
  today_count: number;
}

export interface CollegeHomeData {
  settings: SiteSettings;
  heroSlides: HeroSlide[];
  promoCards: PromoCard[];
  personalities: Personality[];
  notices: NoticeItem[];
  news: NewsItem[];
  achievements: AchievementItem[];
  photos: GalleryPhoto[];
  videos: GalleryVideo[];
  visitors: VisitorStats;
  isSupabaseConnected: boolean;
}
