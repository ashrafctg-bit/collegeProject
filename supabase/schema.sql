-- ============================================================================
-- EVERGREEN INTERNATIONAL COLLEGE (EIC) - SUPABASE SCHEMA, RLS, STORAGE & SEED
-- Run this entire script inside your Supabase SQL Editor.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. PROFILES & ROLE AUTHORIZATION
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT DEFAULT 'College Administrator',
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('admin', 'editor', 'viewer')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION public.is_cms_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role IN ('admin', 'editor')
  );
$$;

-- Automatically create a profile row when a user signs up (first user becomes admin)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  user_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO user_count FROM public.profiles;
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Administrator'),
    CASE WHEN user_count = 0 THEN 'admin' ELSE 'viewer' END
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. SITE SETTINGS
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default-settings',
  college_name_en TEXT NOT NULL,
  college_name_bn TEXT NOT NULL,
  short_name TEXT NOT NULL DEFAULT 'EIC',
  eiin_number TEXT NOT NULL DEFAULT 'EIIN: 138420',
  established_year TEXT NOT NULL DEFAULT '2012',
  tagline_en TEXT NOT NULL,
  tagline_bn TEXT NOT NULL,
  hero_quote_en TEXT NOT NULL,
  hero_quote_bn TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address_en TEXT NOT NULL,
  address_bn TEXT NOT NULL,
  office_hours_en TEXT NOT NULL,
  office_hours_bn TEXT NOT NULL,
  facebook_url TEXT NOT NULL DEFAULT '',
  youtube_url TEXT NOT NULL DEFAULT '',
  admission_open BOOLEAN NOT NULL DEFAULT TRUE,
  admission_banner_en TEXT NOT NULL DEFAULT '',
  admission_banner_bn TEXT NOT NULL DEFAULT '',
  copyright_en TEXT NOT NULL,
  copyright_bn TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. HERO SLIDES
CREATE TABLE IF NOT EXISTS public.hero_slides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  subtitle_en TEXT NOT NULL,
  subtitle_bn TEXT NOT NULL,
  quote_en TEXT NOT NULL DEFAULT 'My Lord! Increase me in knowledge.',
  quote_bn TEXT NOT NULL DEFAULT 'হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।',
  image_url TEXT NOT NULL,
  cta_primary_label_en TEXT NOT NULL DEFAULT 'Explore More',
  cta_primary_label_bn TEXT NOT NULL DEFAULT 'আরও জানুন',
  cta_primary_href TEXT NOT NULL DEFAULT '/about',
  cta_secondary_label_en TEXT NOT NULL DEFAULT 'Admission',
  cta_secondary_label_bn TEXT NOT NULL DEFAULT 'ভর্তি তথ্য',
  cta_secondary_href TEXT NOT NULL DEFAULT '/admission',
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. QUICK ACCESS PROMOTIONAL CARDS
CREATE TABLE IF NOT EXISTS public.promo_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_bn TEXT NOT NULL,
  button_label_en TEXT NOT NULL DEFAULT 'Learn More',
  button_label_bn TEXT NOT NULL DEFAULT 'বিস্তারিত জানুন',
  href TEXT NOT NULL,
  image_url TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#2563EB',
  overlay_from TEXT NOT NULL DEFAULT 'rgba(18, 59, 112, 0.88)',
  overlay_to TEXT NOT NULL DEFAULT 'rgba(37, 99, 235, 0.78)',
  icon_name TEXT NOT NULL DEFAULT 'GraduationCap',
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 5. COLLEGE PERSONALITIES
CREATE TABLE IF NOT EXISTS public.personalities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role_key TEXT UNIQUE NOT NULL,
  name_en TEXT NOT NULL,
  name_bn TEXT NOT NULL,
  designation_en TEXT NOT NULL,
  designation_bn TEXT NOT NULL,
  bio_en TEXT NOT NULL,
  bio_bn TEXT NOT NULL,
  message_en TEXT NOT NULL DEFAULT '',
  message_bn TEXT NOT NULL DEFAULT '',
  photo_url TEXT,
  card_theme TEXT NOT NULL DEFAULT 'navy' CHECK (card_theme IN ('navy', 'crimson', 'cyan', 'emerald')),
  is_placeholder BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. NOTICES
CREATE TABLE IF NOT EXISTS public.notices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  summary_en TEXT NOT NULL DEFAULT '',
  summary_bn TEXT NOT NULL DEFAULT '',
  content_en TEXT NOT NULL DEFAULT '',
  content_bn TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL CHECK (category IN ('Academic', 'Admission', 'Examination', 'Administration', 'Events')),
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  is_important BOOLEAN NOT NULL DEFAULT FALSE,
  pdf_url TEXT,
  pdf_filename TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. NEWS & ANNOUNCEMENTS
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  category_en TEXT NOT NULL DEFAULT 'Campus',
  category_bn TEXT NOT NULL DEFAULT 'ক্যাম্পাস',
  excerpt_en TEXT NOT NULL,
  excerpt_bn TEXT NOT NULL,
  content_en TEXT NOT NULL,
  content_bn TEXT NOT NULL,
  image_url TEXT NOT NULL,
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level TEXT NOT NULL CHECK (level IN ('international', 'national', 'division', 'district', 'other')),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_bn TEXT NOT NULL,
  recipient_en TEXT NOT NULL DEFAULT 'Evergreen International College',
  recipient_bn TEXT NOT NULL DEFAULT 'এভারগ্রিন ইন্টারন্যাশনাল কলেজ',
  achievement_date DATE NOT NULL DEFAULT CURRENT_DATE,
  certificate_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. PHOTO GALLERY
CREATE TABLE IF NOT EXISTS public.gallery_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  category_en TEXT NOT NULL DEFAULT 'Campus',
  category_bn TEXT NOT NULL DEFAULT 'ক্যাম্পাস',
  caption_en TEXT NOT NULL DEFAULT '',
  caption_bn TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. VIDEO GALLERY
CREATE TABLE IF NOT EXISTS public.gallery_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  description_en TEXT NOT NULL DEFAULT '',
  description_bn TEXT NOT NULL DEFAULT '',
  video_type TEXT NOT NULL DEFAULT 'youtube' CHECK (video_type IN ('youtube', 'upload')),
  video_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  duration TEXT NOT NULL DEFAULT '03:00',
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. ADMISSION INQUIRIES / APPLICATIONS
CREATE TABLE IF NOT EXISTS public.admission_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name TEXT NOT NULL,
  guardian_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  program_group TEXT NOT NULL,
  medium TEXT NOT NULL DEFAULT 'English Version',
  ssc_gpa TEXT DEFAULT '',
  message TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'accepted')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. VISITOR STATS & ATOMIC INCREMENT RPC
CREATE TABLE IF NOT EXISTS public.visitor_stats (
  id INTEGER PRIMARY KEY DEFAULT 1,
  stat_date DATE NOT NULL DEFAULT CURRENT_DATE,
  stat_month TEXT NOT NULL DEFAULT TO_CHAR(CURRENT_DATE, 'YYYY-MM'),
  total_count BIGINT NOT NULL DEFAULT 148920,
  monthly_count BIGINT NOT NULL DEFAULT 12450,
  today_count BIGINT NOT NULL DEFAULT 342
);

INSERT INTO public.visitor_stats (id, stat_date, stat_month, total_count, monthly_count, today_count)
VALUES (1, CURRENT_DATE, TO_CHAR(CURRENT_DATE, 'YYYY-MM'), 148920, 12450, 342)
ON CONFLICT (id) DO NOTHING;

CREATE OR REPLACE FUNCTION public.increment_visitor_count()
RETURNS TABLE (total_count BIGINT, monthly_count BIGINT, today_count BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  curr_date DATE := CURRENT_DATE;
  curr_month TEXT := TO_CHAR(CURRENT_DATE, 'YYYY-MM');
BEGIN
  UPDATE public.visitor_stats
  SET
    total_count = visitor_stats.total_count + 1,
    monthly_count = CASE
      WHEN visitor_stats.stat_month = curr_month THEN visitor_stats.monthly_count + 1
      ELSE 1
    END,
    today_count = CASE
      WHEN visitor_stats.stat_date = curr_date THEN visitor_stats.today_count + 1
      ELSE 1
    END,
    stat_date = curr_date,
    stat_month = curr_month
  WHERE id = 1;

  RETURN QUERY
  SELECT vs.total_count, vs.monthly_count, vs.today_count
  FROM public.visitor_stats vs
  WHERE vs.id = 1;
END;
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.personalities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admission_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visitor_stats ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_cms_admin());
CREATE POLICY "Admins manage profiles" ON public.profiles
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Site settings
CREATE POLICY "Public read site settings" ON public.site_settings
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin write site settings" ON public.site_settings
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Hero slides
CREATE POLICY "Public read active hero slides" ON public.hero_slides
  FOR SELECT USING (is_active = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write hero slides" ON public.hero_slides
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Promo cards
CREATE POLICY "Public read active promo cards" ON public.promo_cards
  FOR SELECT USING (is_active = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write promo cards" ON public.promo_cards
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Personalities
CREATE POLICY "Public read active personalities" ON public.personalities
  FOR SELECT USING (is_active = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write personalities" ON public.personalities
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Notices
CREATE POLICY "Public read published notices" ON public.notices
  FOR SELECT USING (is_published = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write notices" ON public.notices
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- News
CREATE POLICY "Public read published news" ON public.news
  FOR SELECT USING (is_published = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write news" ON public.news
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Achievements
CREATE POLICY "Public read published achievements" ON public.achievements
  FOR SELECT USING (is_published = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write achievements" ON public.achievements
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Gallery Photos
CREATE POLICY "Public read published gallery photos" ON public.gallery_photos
  FOR SELECT USING (is_published = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write gallery photos" ON public.gallery_photos
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Gallery Videos
CREATE POLICY "Public read published gallery videos" ON public.gallery_videos
  FOR SELECT USING (is_published = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin write gallery videos" ON public.gallery_videos
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- Admission Inquiries
CREATE POLICY "Anyone can submit admission inquiry" ON public.admission_inquiries
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admin read and manage inquiries" ON public.admission_inquiries
  FOR SELECT USING (public.is_cms_admin());
CREATE POLICY "Admin update inquiries" ON public.admission_inquiries
  FOR UPDATE USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());
CREATE POLICY "Admin delete inquiries" ON public.admission_inquiries
  FOR DELETE USING (public.is_cms_admin());

-- Visitor Stats
CREATE POLICY "Public read visitor stats" ON public.visitor_stats
  FOR SELECT USING (TRUE);

-- ============================================================================
-- STORAGE BUCKETS & POLICIES
-- ============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES
  ('college-media', 'college-media', TRUE),
  ('notices-pdfs', 'notices-pdfs', TRUE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read college-media" ON storage.objects
  FOR SELECT USING (bucket_id IN ('college-media', 'notices-pdfs'));

CREATE POLICY "Admin upload college media and pdfs" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id IN ('college-media', 'notices-pdfs')
    AND public.is_cms_admin()
  );

CREATE POLICY "Admin update college media and pdfs" ON storage.objects
  FOR UPDATE USING (
    bucket_id IN ('college-media', 'notices-pdfs')
    AND public.is_cms_admin()
  );

CREATE POLICY "Admin delete college media and pdfs" ON storage.objects
  FOR DELETE USING (
    bucket_id IN ('college-media', 'notices-pdfs')
    AND public.is_cms_admin()
  );

-- ============================================================================
-- INITIAL SEED DATA
-- ============================================================================

INSERT INTO public.site_settings (
  id, college_name_en, college_name_bn, short_name, eiin_number, established_year,
  tagline_en, tagline_bn, hero_quote_en, hero_quote_bn, logo_url, phone, email,
  address_en, address_bn, office_hours_en, office_hours_bn, facebook_url, youtube_url,
  admission_open, admission_banner_en, admission_banner_bn, copyright_en, copyright_bn
) VALUES (
  'default-settings',
  'Evergreen International College',
  'এভারগ্রিন ইন্টারন্যাশনাল কলেজ',
  'EIC',
  'EIIN: 138420',
  '2012',
  'Knowledge • Excellence • Future',
  'জ্ঞান • উৎকর্ষ • ভবিষ্যৎ',
  'My Lord! Increase me in knowledge.',
  'হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।',
  '/images/eic-logo.jpg',
  '+880 2-5550-1940',
  'info@evergreen.edu.bd',
  'Sector 11, Evergreen Avenue, Uttara, Dhaka-1230, Bangladesh',
  'সেক্টর ১১, এভারগ্রিন অ্যাভিনিউ, উত্তরা, ঢাকা-১২৩০, বাংলাদেশ',
  'Sun – Thu: 8:00 AM – 4:00 PM',
  'রবি – বৃহস্পতি: সকাল ৮:০০ – বিকাল ৪:০০',
  'https://facebook.com',
  'https://youtube.com',
  TRUE,
  'HSC & International Wing Admissions 2026–2027 Now Open',
  'এইচএসসি ও ইন্টারন্যাশনাল উইং ২০২৬–২০২৭ শিক্ষাবর্ষে ভর্তি চলছে',
  '© 2026 Evergreen International College. All rights reserved.',
  '© ২০২৬ এভারগ্রিন ইন্টারন্যাশনাল কলেজ। সর্বস্বত্ব সংরক্ষিত।'
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.personalities (role_key, name_en, name_bn, designation_en, designation_bn, bio_en, bio_bn, message_en, message_bn, photo_url, card_theme, is_placeholder, sort_order)
VALUES
  ('founder', '[Founder Name — Placeholder]', '[প্রতিষ্ঠাতার নাম — প্লেসহোল্ডার]', 'Founder', 'প্রতিষ্ঠাতা',
   'Placeholder profile for the honorable Founder of Evergreen International College. Update photo and biography via the Admin Dashboard.',
   'এভারগ্রিন ইন্টারন্যাশনাল কলেজের সম্মানিত প্রতিষ্ঠাতার প্লেসহোল্ডার প্রোফাইল। অ্যাডমিন ড্যাশবোর্ড থেকে তথ্য ও ছবি হালনাগাদ করুন।',
   'Education is the foundation of enlightened citizenship. Our vision is to nurture integrity, curiosity, and lifelong service.',
   'সুশিক্ষাই আলোকিত নাগরিক গঠনের মূল ভিত্তি। সততা, অনুসন্ধিৎসা ও মানবিক নেতৃত্ব গড়ে তোলাই আমাদের লক্ষ্য।',
   NULL, 'navy', TRUE, 1),
  ('chairman', '[Chairman Name — Placeholder]', '[চেয়ারম্যানের নাম — প্লেসহোল্ডার]', 'Chairman, Governing Body', 'চেয়ারম্যান, পরিচালনা পর্ষদ',
   'Placeholder profile for the Chairman of the Governing Body. Official credentials and portrait can be uploaded anytime from Admin Settings.',
   'পরিচালনা পর্ষদের সম্মানিত চেয়ারম্যানের প্লেসহোল্ডার প্রোফাইল। অ্যাডমিন প্যানেল থেকে আসল নাম, পদবি ও ছবি যুক্ত করা যাবে।',
   'Through disciplined governance and continuous investment in faculty and infrastructure, we ensure every student thrives.',
   'সুশৃঙ্খল পরিচালনা ও দক্ষ শিক্ষকমণ্ডলীর সমন্বয়ে আমরা প্রতিটি শিক্ষার্থীর সর্বাঙ্গীণ বিকাশ নিশ্চিত করি।',
   NULL, 'crimson', TRUE, 2),
  ('principal', '[Principal Name — Placeholder]', '[অধ্যক্ষের নাম — প্লেসহোল্ডার]', 'Principal', 'অধ্যক্ষ',
   'Placeholder profile for the Principal of Evergreen International College. Replace with authentic academic biography and portrait in the CMS.',
   'এভারগ্রিন ইন্টারন্যাশনাল কলেজের অধ্যক্ষের প্লেসহোল্ডার প্রোফাইল। সিএমএস ড্যাশবোর্ডের মাধ্যমে প্রকৃত তথ্য ও প্রতিকৃতি সংযুক্ত করুন।',
   'Guided by Knowledge • Excellence • Future, we inspire learners to ask deeper questions and lead with compassion.',
   'জ্ঞান • উৎকর্ষ • ভবিষ্যৎ মূলমন্ত্রকে ধারণ করে আমরা শিক্ষার্থীদের একাডেমিক শ্রেষ্ঠত্ব ও মানবিক নেতৃত্বে অনুপ্রাণিত করি।',
   NULL, 'cyan', TRUE, 3),
  ('vice_principal', '[Vice Principal Name — Placeholder]', '[উপাধ্যক্ষের নাম — প্লেসহোল্ডার]', 'Vice Principal', 'উপাধ্যক্ষ',
   'Placeholder profile for the Vice Principal overseeing academic coordination and student affairs. Fully editable from the Admin Dashboard.',
   'একাডেমিক সমন্বয় ও শিক্ষার্থী কল্যাণের দায়িত্বে নিয়োজিত উপাধ্যক্ষের প্লেসহোল্ডার প্রোফাইল। অ্যাডমিন ড্যাশবোর্ড থেকে সম্পাদনাযোগ্য।',
   'Together with our dedicated faculty, we provide personalized mentorship and co-curricular opportunities for every learner.',
   'নিবেদিতপ্রাণ শিক্ষকমণ্ডলীর সহায়তায় আমরা প্রতিটি শিক্ষার্থীর জন্য ব্যক্তিগত দিকনির্দেশনা নিশ্চিত করি।',
   NULL, 'emerald', TRUE, 4)
ON CONFLICT (role_key) DO NOTHING;

INSERT INTO public.promo_cards (slug, title_en, title_bn, description_en, description_bn, button_label_en, button_label_bn, href, image_url, accent_color, overlay_from, overlay_to, icon_name, sort_order)
VALUES
  ('admission', 'ADMISSION', 'ভর্তি তথ্য', 'Apply online for Science, Business Studies, Humanities, and International Track programs for 2026–2027.', '২০২৬–২০২৭ শিক্ষাবর্ষে বিজ্ঞান, ব্যবসায় শিক্ষা, মানবিক ও ইন্টারন্যাশনাল ট্র্যাকে ভর্তির আবেদন করুন।', 'Learn More', 'বিস্তারিত জানুন', '/admission', '/images/cards/admission.jpg', '#2563EB', 'rgba(18, 59, 112, 0.88)', 'rgba(37, 99, 235, 0.78)', 'GraduationCap', 1),
  ('calendar', 'CALENDAR & EVENTS', 'ক্যালেন্ডার ও ইভেন্ট', 'View semester schedules, examination timelines, national observances, and annual college events.', 'সেমিস্টার সময়সূচি, পরীক্ষার রুটিন, জাতীয় দিবস এবং বার্ষিক একাডেমিক কার্যক্রম দেখুন।', 'Learn More', 'বিস্তারিত জানুন', '/academic#calendar', '/images/cards/calendar.jpg', '#059669', 'rgba(6, 78, 59, 0.88)', 'rgba(5, 150, 105, 0.78)', 'CalendarDays', 2),
  ('clubs', 'STUDENT CLUBS', 'শিক্ষার্থী ক্লাবসমূহ', 'Discover Robotics, Debate, Olympiad, Literature, Photography, and Social Welfare clubs.', 'রোবটিক্স, বিতর্ক, অলিম্পিয়াড, সাহিত্য, ফটোগ্রাফি এবং সমাজকল্যাণ ক্লাবে অংশগ্রহণ করুন।', 'Learn More', 'বিস্তারিত জানুন', '/academic#clubs', '/images/cards/clubs.jpg', '#0284C7', 'rgba(12, 74, 110, 0.88)', 'rgba(2, 132, 199, 0.78)', 'Sparkles', 3),
  ('virtual-tour', 'VIRTUAL CAMPUS TOUR', 'ভার্চুয়াল ক্যাম্পাস ট্যুর', 'Take an interactive visual walkthrough of our smart classrooms, labs, auditorium, and green grounds.', 'আমাদের স্মার্ট শ্রেণিকক্ষ, ল্যাবরেটরি, অডিটোরিয়াম ও সবুজ ক্যাম্পাসের ভার্চুয়াল ভ্রমণ করুন।', 'Learn More', 'বিস্তারিত জানুন', '/gallery#tour', '/images/cards/virtual-tour.jpg', '#DC2626', 'rgba(127, 29, 29, 0.88)', 'rgba(220, 38, 38, 0.78)', 'Compass', 4)
ON CONFLICT (slug) DO NOTHING;
