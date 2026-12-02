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
} from "@/types/cms";

export const defaultSettings: SiteSettings = {
  id: "default-settings",
  college_name_en: "Evergreen International College",
  college_name_bn: "এভারগ্রিন ইন্টারন্যাশনাল কলেজ",
  short_name: "EIC",
  eiin_number: "EIIN: 138420",
  established_year: "2012",
  tagline_en: "Knowledge • Excellence • Future",
  tagline_bn: "জ্ঞান • উৎকর্ষ • ভবিষ্যৎ",
  hero_quote_en: "My Lord! Increase me in knowledge.",
  hero_quote_bn: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
  logo_url: "/images/eic-logo.jpg",
  phone: "+880 2-5550-1940",
  email: "info@evergreen.edu.bd",
  address_en: "Sector 11, Evergreen Avenue, Uttara, Dhaka-1230, Bangladesh",
  address_bn: "সেক্টর ১১, এভারগ্রিন অ্যাভিনিউ, উত্তরা, ঢাকা-১২৩০, বাংলাদেশ",
  office_hours_en: "Sun – Thu: 8:00 AM – 4:00 PM",
  office_hours_bn: "রবি – বৃহস্পতি: সকাল ৮:০০ – বিকাল ৪:০০",
  facebook_url: "https://facebook.com",
  youtube_url: "https://youtube.com",
  admission_open: true,
  admission_banner_en: "HSC & International Wing Admissions 2026–2027 Now Open",
  admission_banner_bn: "এইচএসসি ও ইন্টারন্যাশনাল উইং ২০২৬–২০২৭ শিক্ষাবর্ষে ভর্তি চলছে",
  copyright_en: "© 2026 Evergreen International College. All rights reserved.",
  copyright_bn: "© ২০২৬ এভারগ্রিন ইন্টারন্যাশনাল কলেজ। সর্বস্বত্ব সংরক্ষিত।",
};

export const defaultHeroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    title_en: "Evergreen International College",
    title_bn: "এভারগ্রিন ইন্টারন্যাশনাল কলেজ",
    subtitle_en: "Knowledge • Excellence • Future — Shaping Ethical & Future-Ready Scholars in Bangladesh",
    subtitle_bn: "জ্ঞান • উৎকর্ষ • ভবিষ্যৎ — বাংলাদেশে নৈতিক ও ভবিষ্যৎমুখী মেধাবী প্রজন্ম গড়ে তোলার অঙ্গীকার",
    quote_en: "My Lord! Increase me in knowledge.",
    quote_bn: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
    image_url: "/images/hero/campus-main.jpg",
    cta_primary_label_en: "Explore More",
    cta_primary_label_bn: "আরও জানুন",
    cta_primary_href: "/about",
    cta_secondary_label_en: "Admission",
    cta_secondary_label_bn: "ভর্তি তথ্য",
    cta_secondary_href: "/admission",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "slide-2",
    title_en: "Digital Library & STEM Labs",
    title_bn: "আধুনিক ডিজিটাল লাইব্রেরি ও স্টেম ল্যাব",
    subtitle_en: "Empowering inquiry-driven learning with modern science laboratories and rich research archives.",
    subtitle_bn: "আধুনিক বিজ্ঞান গবেষণাগার ও সমৃদ্ধ ডিজিটাল লাইব্রেরির মাধ্যমে অনুসন্ধানমূলক শিক্ষার প্রসার।",
    quote_en: "My Lord! Increase me in knowledge.",
    quote_bn: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
    image_url: "/images/hero/campus-library.jpg",
    cta_primary_label_en: "Explore Academic",
    cta_primary_label_bn: "একাডেমিক কার্যক্রম",
    cta_primary_href: "/academic",
    cta_secondary_label_en: "Admission",
    cta_secondary_label_bn: "ভর্তি তথ্য",
    cta_secondary_href: "/admission",
    sort_order: 2,
    is_active: true,
  },
  {
    id: "slide-3",
    title_en: "Vibrant Green Campus Life",
    title_bn: "সবুজ ও প্রাণবন্ত ক্যাম্পাস জীবন",
    subtitle_en: "Where academic rigor meets leadership clubs, debate, robotics, sports, and community service.",
    subtitle_bn: "পড়াশোনার পাশাপাশি বিতর্ক, রোবটিক্স, ক্রীড়া ও সাংস্কৃতিক চর্চায় পরিপূর্ণ একটি আদর্শ ক্যাম্পাস।",
    quote_en: "My Lord! Increase me in knowledge.",
    quote_bn: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
    image_url: "/images/hero/campus-courtyard.jpg",
    cta_primary_label_en: "Virtual Tour",
    cta_primary_label_bn: "ভার্চুয়াল ট্যুর",
    cta_primary_href: "/gallery",
    cta_secondary_label_en: "Admission",
    cta_secondary_label_bn: "ভর্তি তথ্য",
    cta_secondary_href: "/admission",
    sort_order: 3,
    is_active: true,
  },
];

export const defaultPromoCards: PromoCard[] = [
  {
    id: "card-admission",
    slug: "admission",
    title_en: "ADMISSION",
    title_bn: "ভর্তি তথ্য",
    description_en:
      "Apply online for Science, Business Studies, Humanities, and International Track programs for 2026–2027.",
    description_bn:
      "২০২৬–২০২৭ শিক্ষাবর্ষে বিজ্ঞান, ব্যবসায় শিক্ষা, মানবিক ও ইন্টারন্যাশনাল ট্র্যাকে ভর্তির আবেদন করুন।",
    button_label_en: "Learn More",
    button_label_bn: "বিস্তারিত জানুন",
    href: "/admission",
    image_url: "/images/cards/admission.jpg",
    accent_color: "#2563EB",
    overlay_from: "rgba(18, 59, 112, 0.88)",
    overlay_to: "rgba(37, 99, 235, 0.78)",
    icon_name: "GraduationCap",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "card-calendar",
    slug: "calendar",
    title_en: "CALENDAR & EVENTS",
    title_bn: "ক্যালেন্ডার ও ইভেন্ট",
    description_en:
      "View semester schedules, examination timelines, national observances, and annual college events.",
    description_bn:
      "সেমিস্টার সময়সূচি, পরীক্ষার রুটিন, জাতীয় দিবস এবং বার্ষিক একাডেমিক কার্যক্রম দেখুন।",
    button_label_en: "Learn More",
    button_label_bn: "বিস্তারিত জানুন",
    href: "/academic#calendar",
    image_url: "/images/cards/calendar.jpg",
    accent_color: "#059669",
    overlay_from: "rgba(6, 78, 59, 0.88)",
    overlay_to: "rgba(5, 150, 105, 0.78)",
    icon_name: "CalendarDays",
    sort_order: 2,
    is_active: true,
  },
  {
    id: "card-clubs",
    slug: "clubs",
    title_en: "STUDENT CLUBS",
    title_bn: "শিক্ষার্থী ক্লাবসমূহ",
    description_en:
      "Discover Robotics, Debate, Olympiad, Literature, Photography, and Social Welfare clubs.",
    description_bn:
      "রোবটিক্স, বিতর্ক, অলিম্পিয়াড, সাহিত্য, ফটোগ্রাফি এবং সমাজকল্যাণ ক্লাবে অংশগ্রহণ করুন।",
    button_label_en: "Learn More",
    button_label_bn: "বিস্তারিত জানুন",
    href: "/academic#clubs",
    image_url: "/images/cards/clubs.jpg",
    accent_color: "#0284C7",
    overlay_from: "rgba(12, 74, 110, 0.88)",
    overlay_to: "rgba(2, 132, 199, 0.78)",
    icon_name: "Sparkles",
    sort_order: 3,
    is_active: true,
  },
  {
    id: "card-tour",
    slug: "virtual-tour",
    title_en: "VIRTUAL CAMPUS TOUR",
    title_bn: "ভার্চুয়াল ক্যাম্পাস ট্যুর",
    description_en:
      "Take an interactive visual walkthrough of our smart classrooms, labs, auditorium, and green grounds.",
    description_bn:
      "আমাদের স্মার্ট শ্রেণিকক্ষ, ল্যাবরেটরি, অডিটোরিয়াম ও সবুজ ক্যাম্পাসের ভার্চুয়াল ভ্রমণ করুন।",
    button_label_en: "Learn More",
    button_label_bn: "বিস্তারিত জানুন",
    href: "/gallery#tour",
    image_url: "/images/cards/virtual-tour.jpg",
    accent_color: "#DC2626",
    overlay_from: "rgba(127, 29, 29, 0.88)",
    overlay_to: "rgba(220, 38, 38, 0.78)",
    icon_name: "Compass",
    sort_order: 4,
    is_active: true,
  },
];

export const defaultPersonalities: Personality[] = [
  {
    id: "pers-founder",
    role_key: "founder",
    name_en: "[Founder Name — Placeholder]",
    name_bn: "[প্রতিষ্ঠাতার নাম — প্লেসহোল্ডার]",
    designation_en: "Founder",
    designation_bn: "প্রতিষ্ঠাতা",
    bio_en:
      "Placeholder profile for the honorable Founder of Evergreen International College. Update photo and biography via the Admin Dashboard.",
    bio_bn:
      "এভারগ্রিন ইন্টারন্যাশনাল কলেজের সম্মানিত প্রতিষ্ঠাতার প্লেসহোল্ডার প্রোফাইল। অ্যাডমিন ড্যাশবোর্ড থেকে তথ্য ও ছবি হালনাগাদ করুন।",
    message_en:
      "Education is the foundation of enlightened citizenship. Our vision for Evergreen International College is to nurture integrity, curiosity, and lifelong service.",
    message_bn:
      "সুশিক্ষাই আলোকিত নাগরিক গঠনের মূল ভিত্তি। এভারগ্রিন ইন্টারন্যাশনাল কলেজের লক্ষ্য হলো সততা, অনুসন্ধিৎসা ও মানবিক নেতৃত্ব গড়ে তোলা।",
    photo_url: null,
    card_theme: "navy",
    is_placeholder: true,
    sort_order: 1,
    is_active: true,
  },
  {
    id: "pers-chairman",
    role_key: "chairman",
    name_en: "[Chairman Name — Placeholder]",
    name_bn: "[চেয়ারম্যানের নাম — প্লেসহোল্ডার]",
    designation_en: "Chairman, Governing Body",
    designation_bn: "চেয়ারম্যান, পরিচালনা পর্ষদ",
    bio_en:
      "Placeholder profile for the Chairman of the Governing Body. Official credentials and portrait can be uploaded anytime from Admin Settings.",
    bio_bn:
      "পরিচালনা পর্ষদের সম্মানিত চেয়ারম্যানের প্লেসহোল্ডার প্রোফাইল। অ্যাডমিন প্যানেল থেকে আসল নাম, পদবি ও ছবি যুক্ত করা যাবে।",
    message_en:
      "Through disciplined governance and continuous investment in faculty and infrastructure, we ensure every student thrives in a safe, inspiring environment.",
    message_bn:
      "সুশৃঙ্খল পরিচালনা এবং আধুনিক অবকাঠামো ও দক্ষ শিক্ষকমণ্ডলীর সমন্বয়ে আমরা প্রতিটি শিক্ষার্থীর সর্বাঙ্গীণ বিকাশ নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ।",
    photo_url: null,
    card_theme: "crimson",
    is_placeholder: true,
    sort_order: 2,
    is_active: true,
  },
  {
    id: "pers-principal",
    role_key: "principal",
    name_en: "[Principal Name — Placeholder]",
    name_bn: "[অধ্যক্ষের নাম — প্লেসহোল্ডার]",
    designation_en: "Principal",
    designation_bn: "অধ্যক্ষ",
    bio_en:
      "Placeholder profile for the Principal of Evergreen International College. Replace with authentic academic biography and portrait in the CMS.",
    bio_bn:
      "এভারগ্রিন ইন্টারন্যাশনাল কলেজের অধ্যক্ষের প্লেসহোল্ডার প্রোফাইল। সিএমএস ড্যাশবোর্ডের মাধ্যমে প্রকৃত তথ্য ও প্রতিকৃতি সংযুক্ত করুন।",
    message_en:
      "Guided by our motto 'Knowledge • Excellence • Future', we inspire learners to ask deeper questions, excel academically, and lead with compassion.",
    message_bn:
      "'জ্ঞান • উৎকর্ষ • ভবিষ্যৎ' মূলমন্ত্রকে ধারণ করে আমরা শিক্ষার্থীদের গভীর চিন্তা, একাডেমিক শ্রেষ্ঠত্ব ও মানবিক নেতৃত্বে অনুপ্রাণিত করি।",
    photo_url: null,
    card_theme: "cyan",
    is_placeholder: true,
    sort_order: 3,
    is_active: true,
  },
  {
    id: "pers-vice-principal",
    role_key: "vice_principal",
    name_en: "[Vice Principal Name — Placeholder]",
    name_bn: "[উপাধ্যক্ষের নাম — প্লেসহোল্ডার]",
    designation_en: "Vice Principal",
    designation_bn: "উপাধ্যক্ষ",
    bio_en:
      "Placeholder profile for the Vice Principal overseeing academic coordination and student affairs. Fully editable from the Admin Dashboard.",
    bio_bn:
      "একাডেমিক সমন্বয় ও শিক্ষার্থী কল্যাণের দায়িত্বে নিয়োজিত উপাধ্যক্ষের প্লেসহোল্ডার প্রোফাইল। অ্যাডমিন ড্যাশবোর্ড থেকে সম্পাদনাযোগ্য।",
    message_en:
      "Together with our dedicated faculty, we provide personalized mentorship, co-curricular opportunities, and structured support for every learner.",
    message_bn:
      "নিবেদিতপ্রাণ শিক্ষকমণ্ডলীর সহায়তায় আমরা প্রতিটি শিক্ষার্থীর জন্য ব্যক্তিগত দিকনির্দেশনা ও সহশিক্ষা কার্যক্রমের সুযোগ নিশ্চিত করি।",
    photo_url: null,
    card_theme: "emerald",
    is_placeholder: true,
    sort_order: 4,
    is_active: true,
  },
];

export const defaultNotices: NoticeItem[] = [
  {
    id: "notice-1",
    title_en: "HSC First Year Admission Circular & Online Application Schedule (2026–2027)",
    title_bn: "একাদশ শ্রেণিতে ভর্তি বিজ্ঞপ্তি ও অনলাইন আবেদনের সময়সূচি (২০২৬–২০২৭)",
    summary_en:
      "Applications are invited for Science, Business Studies, and Humanities groups. Merit list publication and document verification dates enclosed.",
    summary_bn:
      "বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক শাখায় ভর্তির জন্য আবেদন আহ্বান করা হচ্ছে। মেধাতালিকা প্রকাশ ও কাগজপত্র যাচাইয়ের তারিখ সংযুক্ত।",
    content_en:
      "Evergreen International College invites eligible SSC graduates to apply for HSC First Year Admission (2026–2027) in English and Bangla versions across Science, Business Studies, and Humanities.\n\nKey Dates:\n• Online Form Submission: December 05 – December 25, 2026\n• First Merit List Publication: December 30, 2026\n• Admission Confirmation & Orientation: January 10, 2027\n\nPlease download the official circular PDF for GPA requirements and required documents.",
    content_bn:
      "এভারগ্রিন ইন্টারন্যাশনাল কলেজে ২০২৬–২০২৭ শিক্ষাবর্ষে একাদশ শ্রেণিতে বাংলা ও ইংরেজি ভার্সনে বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক শাখায় ভর্তির আবেদন আহ্বান করা যাচ্ছে।\n\nগুরুত্বপূর্ণ তারিখসমূহ:\n• অনলাইন আবেদন: ০৫ ডিসেম্বর – ২৫ ডিসেম্বর ২০২৬\n• প্রথম মেধাতালিকা প্রকাশ: ৩০ ডিসেম্বর ২০২৬\n• ভর্তি নিশ্চায়ন ও ওরিয়েন্টেশন: ১০ জানুয়ারি ২০২৭\n\nবিস্তারিত যোগ্যতা ও প্রয়োজনীয় কাগজপত্রের জন্য অফিসিয়াল পিডিএফ ডাউনলোড করুন।",
    category: "Admission",
    published_at: "2026-12-01",
    is_important: true,
    pdf_url: "/api/notices/notice-1/pdf",
    pdf_filename: "EIC-HSC-Admission-Circular-2026.pdf",
    is_published: true,
  },
  {
    id: "notice-2",
    title_en: "Winter Semester Final Examination Routine & Seat Plan Guidelines",
    title_bn: "শীতকালীন সেমিস্টার চূড়ান্ত পরীক্ষার রুটিন ও আসন বিন্যাস নির্দেশিকা",
    summary_en:
      "Updated timetable for XI & XII Year-End Assessments along with laboratory practical exam dates and admit card collection notice.",
    summary_bn:
      "একাদশ ও দ্বাদশ শ্রেণির বার্ষিক ও প্রাক-নির্বাচনী পরীক্ষার সময়সূচি, ব্যবহারিক পরীক্ষা এবং প্রবেশপত্র সংগ্রহের নির্দেশনা।",
    content_en:
      "All students of Class XI and XII are informed that the Winter Semester Final Examinations will commence on December 14, 2026 at 9:30 AM sharp.\n\nAdmit cards must be collected from the Academic Office by December 10, 2026 after clearing library and laboratory dues. Electronic smartwatches and programmable devices are strictly prohibited inside the examination hall.",
    content_bn:
      "একাদশ ও দ্বাদশ শ্রেণির সকল শিক্ষার্থীকে জানানো যাচ্ছে যে আগামী ১৪ ডিসেম্বর ২০২৬ সকাল ৯:৩০ ঘটিকায় শীতকালীন সেমিস্টার চূড়ান্ত পরীক্ষা শুরু হবে।\n\nআগামী ১০ ডিসেম্বরের মধ্যে একাডেমিক অফিস থেকে প্রবেশপত্র সংগ্রহ করতে হবে। পরীক্ষার হলে যেকোনো স্মার্ট ডিভাইস বহন সম্পূর্ণ নিষিদ্ধ।",
    category: "Examination",
    published_at: "2026-11-28",
    is_important: true,
    pdf_url: "/api/notices/notice-2/pdf",
    pdf_filename: "EIC-Exam-Routine-Dec-2026.pdf",
    is_published: true,
  },
  {
    id: "notice-3",
    title_en: "Registration Open for Inter-College Science, Robotics & Math Olympiad 2026",
    title_bn: "আন্তঃকলেজ বিজ্ঞান, রোবটিক্স ও গণিত অলিম্পিয়াড ২০২৬-এর নিবন্ধন বিজ্ঞপ্তি",
    summary_en:
      "Student teams from Science and ICT clubs may submit project abstracts to the Co-Curricular Coordinator before December 15.",
    summary_bn:
      "বিজ্ঞান ও আইসিটি ক্লাবের শিক্ষার্থীরা আগামী ১৫ ডিসেম্বরের মধ্যে প্রকল্পের সারসংক্ষেপ জমা দিয়ে নিবন্ধন সম্পন্ন করতে পারবে।",
    content_en:
      "Evergreen International College will host the Annual Science, Robotics & Math Olympiad on December 22, 2026 at the Main Auditorium and Courtyard.\n\nCategories include Autonomous Robotics, Green Energy Models, Software Innovation, and Competitive Mathematics.",
    content_bn:
      "আগামী ২২ ডিসেম্বর ২০২৬ এভারগ্রিন ইন্টারন্যাশনাল কলেজ অডিটোরিয়ামে বার্ষিক বিজ্ঞান, রোবটিক্স ও গণিত অলিম্পিয়াড অনুষ্ঠিত হবে। আগ্রহী শিক্ষার্থীদের নিজ নিজ ক্লাব মডারেটরের নিকট নাম নিবন্ধনের জন্য অনুরোধ করা হলো।",
    category: "Events",
    published_at: "2026-11-24",
    is_important: true,
    pdf_url: "/api/notices/notice-3/pdf",
    pdf_filename: "EIC-Olympiad-Guidelines-2026.pdf",
    is_published: true,
  },
  {
    id: "notice-4",
    title_en: "Parent-Teacher Academic Review Conference & Progress Report Distribution",
    title_bn: "অভিভাবক-শিক্ষক একাডেমিক পর্যালোচনা সভা ও প্রগতি প্রতিবেদন বিতরণ",
    summary_en:
      "Parents and guardians are cordially invited to meet subject teachers regarding mid-term academic progress and attendance.",
    summary_bn:
      "মধ্য-টার্ম পরীক্ষার ফলাফল ও শ্রেণি উপস্থিতি পর্যালোচনার জন্য সম্মানিত অভিভাবকবৃন্দকে উপস্থিত থাকার অনুরোধ জানানো হচ্ছে।",
    content_en:
      "The Parent-Teacher Academic Review Conference will be held on Saturday, December 12, 2026 from 9:00 AM to 1:30 PM across respective departmental classrooms.",
    content_bn:
      "আগামী শনিবার ১২ ডিসেম্বর ২০২৬ সকাল ৯:০০ টা থেকে দুপুর ১:৩০ টা পর্যন্ত স্ব-স্ব শ্রেণিকক্ষে অভিভাবক-শিক্ষক মতবিনিময় সভা অনুষ্ঠিত হবে।",
    category: "Academic",
    published_at: "2026-11-20",
    is_important: false,
    pdf_url: "/api/notices/notice-4/pdf",
    pdf_filename: "EIC-PTM-Schedule-2026.pdf",
    is_published: true,
  },
  {
    id: "notice-5",
    title_en: "Revised Campus Library Extended Hours & Digital Archive Access",
    title_bn: "ক্যাম্পাস লাইব্রেরির বর্ধিত সময়সূচি ও ডিজিটাল আর্কাইভ ব্যবহারের নির্দেশনা",
    summary_en:
      "Central Library will remain open until 6:00 PM on weekdays during the examination preparation period.",
    summary_bn:
      "পরীক্ষার প্রস্তুতি উপলক্ষ্যে কর্মদিবসে কেন্দ্রীয় লাইব্রেরি সন্ধ্যা ৬:০০ টা পর্যন্ত খোলা থাকবে।",
    content_en:
      "Students may access e-journals, past board question banks, and quiet reading rooms using their EIC Smart Student ID Card.",
    content_bn:
      "শিক্ষার্থীরা তাদের ইআইসি স্মার্ট আইডি কার্ড ব্যবহার করে ই-জার্নাল, প্রশ্নব্যাংক ও রিডিং রুম সুবিধা গ্রহণ করতে পারবে।",
    category: "Academic",
    published_at: "2026-11-16",
    is_important: false,
    pdf_url: null,
    pdf_filename: null,
    is_published: true,
  },
  {
    id: "notice-6",
    title_en: "Victory Day Observance & Campus Office Schedule Notification",
    title_bn: "মহান বিজয় দিবস উদযাপন ও দাপ্তরিক সময়সূচি সংক্রান্ত বিজ্ঞপ্তি",
    summary_en:
      "Special cultural tribute, essay competition, and flag hoisting ceremony guidelines for December 16.",
    summary_bn:
      "১৬ ডিসেম্বর মহান বিজয় দিবস উপলক্ষ্যে পতাকা উত্তোলন, রচনা প্রতিযোগিতা ও সাংস্কৃতিক অনুষ্ঠানের সূচি।",
    content_en:
      "Evergreen International College will observe Victory Day on December 16 with solemnity and pride. Morning assembly begins at 8:00 AM in full college uniform.",
    content_bn:
      "আগামী ১৬ ডিসেম্বর যথাযোগ্য মর্যাদায় মহান বিজয় দিবস উদযাপিত হবে। সকল শিক্ষার্থীকে নির্ধারিত কলেজ ইউনিফর্মে সকাল ৮:০০ ঘটিকায় উপস্থিত থাকার নির্দেশ দেওয়া হলো।",
    category: "Administration",
    published_at: "2026-11-12",
    is_important: false,
    pdf_url: "/api/notices/notice-6/pdf",
    pdf_filename: "EIC-Victory-Day-Program.pdf",
    is_published: true,
  },
];

export const defaultNews: NewsItem[] = [
  {
    id: "news-1",
    slug: "evergreen-robotics-team-national-showcase",
    title_en: "EIC Robotics & Innovation Lab Unveils Smart Green-Campus Automation Prototype",
    title_bn: "ইআইসি রোবটিক্স ও ইনোভেশন ল্যাবে স্মার্ট গ্রিন-ক্যাম্পাস প্রোটোটাইপ উন্মোচন",
    category_en: "Innovation",
    category_bn: "উদ্ভাবন",
    excerpt_en:
      "Students from the Evergreen Robotics Club demonstrated solar-powered classroom automation and AI waste-sorting modules at the annual STEM exhibition.",
    excerpt_bn:
      "বার্ষিক স্টেম প্রদর্শনীতে এভারগ্রিন রোবটিক্স ক্লাবের শিক্ষার্থীরা সৌরশক্তি চালিত স্মার্ট ক্লাসরুম ও এআই বর্জ্য পৃথকীকরণ প্রজেক্ট প্রদর্শন করেছে।",
    content_en:
      "The Evergreen International College Robotics & Science Club presented three flagship student-engineered prototypes during the Annual STEM Exhibition. Faculty mentors praised the interdisciplinary collaboration between Physics, ICT, and Environmental Science students.",
    content_bn:
      "বার্ষিক বিজ্ঞান ও প্রযুক্তি মেলায় এভারগ্রিন ইন্টারন্যাশনাল কলেজের শিক্ষার্থীরা তিনটি উদ্ভাবনী রোবটিক্স প্রজেক্ট উপস্থাপন করে। অতিথিবৃন্দ ও শিক্ষকমণ্ডলী শিক্ষার্থীদের সৃজনশীলতা ও দলীয় কাজের ভূয়সী প্রশংসা করেন।",
    image_url: "/images/cards/clubs.jpg",
    published_at: "2026-11-29",
    is_featured: true,
    is_published: true,
  },
  {
    id: "news-2",
    slug: "digital-library-expansion-2026",
    title_en: "New Digital Research Wing & 5,000+ Reference Volumes Added to Central Library",
    title_bn: "কেন্দ্রীয় লাইব্রেরিতে নতুন ডিজিটাল রিসার্চ উইং ও ৫,০০০+ রেফারেন্স বই সংযোজন",
    category_en: "Campus",
    category_bn: "ক্যাম্পাস",
    excerpt_en:
      "The newly upgraded library floor introduces high-speed research terminals, quiet group study pods, and international Olympiad preparation shelves.",
    excerpt_bn:
      "নবনির্মিত লাইব্রেরি ফ্লোরে উচ্চগতির রিসার্চ ওয়ার্কস্টেশন, দলীয় অধ্যয়ন কক্ষ এবং আন্তর্জাতিক অলিম্পিয়াড প্রস্তুতির বিশেষ কর্নার যুক্ত হয়েছে।",
    content_en:
      "Evergreen International College has inaugurated its expanded Digital Learning Center inside the Central Library, providing students and faculty with seamless access to academic journals, digital textbooks, and collaborative study spaces.",
    content_bn:
      "শিক্ষার্থীদের গবেষণামূলক পড়াশোনা সহজতর করতে কেন্দ্রীয় লাইব্রেরিতে আধুনিক ডিজিটাল লার্নিং সেন্টার উদ্বোধন করা হয়েছে। এখানে দেশি-বিদেশি ই-বুক ও একাডেমিক জার্নাল পড়ার সুযোগ রয়েছে।",
    image_url: "/images/hero/campus-library.jpg",
    published_at: "2026-11-21",
    is_featured: true,
    is_published: true,
  },
  {
    id: "news-3",
    slug: "admission-orientation-open-house",
    title_en: "Prospective Students & Parents Welcomed at EIC Academic Open House 2026",
    title_bn: "নবীন শিক্ষার্থী ও অভিভাবকদের অংশগ্রহণে ইআইসি একাডেমিক ওপেন হাউস ২০২৬ সম্পন্ন",
    category_en: "Admission",
    category_bn: "ভর্তি",
    excerpt_en:
      "Over 600 prospective families toured the campus laboratories, met department heads, and explored merit scholarship pathways.",
    excerpt_bn:
      "৬০০-র বেশি শিক্ষার্থী ও অভিভাবক ক্যাম্পাসের ল্যাবরেটরি পরিদর্শন করেন এবং মেধাবৃত্তি ও ভর্তি প্রক্রিয়া সম্পর্কে সরাসরি তথ্য সংগ্রহ করেন।",
    content_en:
      "Evergreen International College hosted its annual Open House ahead of the 2026–2027 admission cycle. Visitors explored campus facilities, counseling desks, and co-curricular club booths.",
    content_bn:
      "২০২৬–২০২৭ শিক্ষাবর্ষের ভর্তি কার্যক্রমকে সামনে রেখে এভারগ্রিন ইন্টারন্যাশনাল কলেজে ওপেন হাউস অনুষ্ঠিত হয়েছে। এতে শিক্ষার্থীরা বিভাগীয় প্রধান ও ভর্তি কাউন্সিলরদের সাথে সরাসরি কথা বলার সুযোগ পায়।",
    image_url: "/images/cards/admission.jpg",
    published_at: "2026-11-15",
    is_featured: true,
    is_published: true,
  },
  {
    id: "news-4",
    slug: "annual-academic-calendar-leadership-summit",
    title_en: "Student Council & Club Leaders Conclude Annual Leadership Workshop",
    title_bn: "স্টুডেন্ট কাউন্সিল ও ক্লাব প্রতিনিধিদের বার্ষিক নেতৃত্ব কর্মশালা সমাপ্ত",
    category_en: "Student Life",
    category_bn: "শিক্ষার্থী জীবন",
    excerpt_en:
      "Club presidents and class representatives finalized the 2027 cultural, debate, and community outreach calendar.",
    excerpt_bn:
      "ক্লাব সভাপতি ও শ্রেণি প্রতিনিধিদের অংশগ্রহণে ২০২৭ সালের সাংস্কৃতিক, বিতর্ক ও সমাজসেবা কার্যক্রমের বার্ষিক পরিকল্পনা চূড়ান্ত হয়েছে।",
    content_en:
      "Student leaders gathered in the Main Lecture Hall to map out community volunteering drives, inter-college debate festivals, and peer-mentoring initiatives for the upcoming academic year.",
    content_bn:
      "আসন্ন শিক্ষাবর্ষে বিতর্ক উৎসব, স্বেচ্ছাসেবী কার্যক্রম ও সহপাঠী সহায়তা কর্মসূচি পরিচালনার লক্ষ্যে দিনব্যাপী নেতৃত্ব কর্মশালা অনুষ্ঠিত হয়েছে।",
    image_url: "/images/cards/calendar.jpg",
    published_at: "2026-11-08",
    is_featured: false,
    is_published: true,
  },
];

export const defaultAchievements: AchievementItem[] = [
  {
    id: "ach-int-1",
    level: "international",
    title_en: "Bronze Medal — Asian Youth Science & Innovation Challenge",
    title_bn: "ব্রোঞ্জ পদক — এশিয়ান ইয়ুথ সায়েন্স অ্যান্ড ইনোভেশন চ্যালেঞ্জ",
    description_en:
      "Awarded for an eco-friendly water filtration & sensor telemetry model presented by the EIC Senior Science Team.",
    description_bn:
      "ইআইসি সিনিয়র বিজ্ঞান দলের পরিবেশবান্ধব পানি পরিশোধন ও সেন্সর প্রকল্পের জন্য আন্তর্জাতিক স্বীকৃতি।",
    recipient_en: "EIC Senior STEM Delegation",
    recipient_bn: "ইআইসি সিনিয়র স্টেম দল",
    achievement_date: "2026-10-18",
    certificate_url: "/images/certificates/cert-international.svg",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "ach-int-2",
    level: "international",
    title_en: "Global Debate Quarter-Finalist & Best Speaker Citation",
    title_bn: "গ্লোবাল ডিবেট কোয়ার্টার-ফাইনালিস্ট ও সেরা বক্তা সম্মাননা",
    description_en:
      "Represented Bangladesh in the International Youth Parliamentary Debate Forum held virtually across 24 nations.",
    description_bn:
      "২৪টি দেশের অংশগ্রহণে আন্তর্জাতিক যুব সংসদীয় বিতর্ক প্রতিযোগিতায় বাংলাদেশের প্রতিনিধিত্ব ও সম্মাননা অর্জন।",
    recipient_en: "EIC English Debating Society",
    recipient_bn: "ইআইসি ইংরেজি বিতর্ক ক্লাব",
    achievement_date: "2026-08-24",
    certificate_url: "/images/certificates/cert-international.svg",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "ach-nat-1",
    level: "national",
    title_en: "Champion — Bangladesh National Inter-College Robotics Cup",
    title_bn: "চ্যাম্পিয়ন — বাংলাদেশ জাতীয় আন্তঃকলেজ রোবটিক্স কাপ",
    description_en:
      "Secured First Place among 120+ participating colleges in autonomous line-following and rescue-bot challenges.",
    description_bn:
      "দেশের ১২০টিরও বেশি কলেজের মধ্যে স্বয়ংক্রিয় রোবট পরিচালনায় প্রথম স্থান অর্জন।",
    recipient_en: "Evergreen Robotics Club",
    recipient_bn: "এভারগ্রিন রোবটিক্স ক্লাব",
    achievement_date: "2026-09-14",
    certificate_url: "/images/certificates/cert-national.svg",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "ach-nat-2",
    level: "national",
    title_en: "National HSC Academic Merit Distinction (99.4% Pass & GPA-5 Honours)",
    title_bn: "জাতীয় পর্যায়ে এইচএসসি একাডেমিক শ্রেষ্ঠত্ব ও জিপিএ-৫ সম্মাননা",
    description_en:
      "Recognized for consistently outstanding board examination results and top-tier university admission placements.",
    description_bn:
      "বোর্ড পরীক্ষায় ধারাবাহিক কৃতিত্বপূর্ণ ফলাফল এবং শীর্ষস্থানীয় বিশ্ববিদ্যালয়ে ভর্তির সাফল্যে জাতীয় স্বীকৃতি।",
    recipient_en: "Academic Cohort 2025–2026",
    recipient_bn: "একাডেমিক ব্যাচ ২০২৫–২০২৬",
    achievement_date: "2026-07-30",
    certificate_url: "/images/certificates/cert-national.svg",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "ach-div-1",
    level: "division",
    title_en: "First Runner-Up — Dhaka Division Math & Physics Olympiad",
    title_bn: "প্রথম রানার-আপ — ঢাকা বিভাগীয় গণিত ও পদার্থবিজ্ঞান অলিম্পিয়াড",
    description_en:
      "Four EIC scholars qualified for the national camp following stellar scores in the Dhaka Divisional round.",
    description_bn:
      "ঢাকা বিভাগীয় পর্বে অসাধারণ কৃতিত্ব দেখিয়ে ইআইসি-র চারজন শিক্ষার্থী জাতীয় ক্যাম্পের জন্য নির্বাচিত হয়েছে।",
    recipient_en: "EIC Olympiad Circle",
    recipient_bn: "ইআইসি অলিম্পিয়াড সার্কেল",
    achievement_date: "2026-06-19",
    certificate_url: "/images/certificates/cert-division.svg",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "ach-div-2",
    level: "division",
    title_en: "Divisional Champions — Inter-College Bangla Literature & Recitation",
    title_bn: "বিভাগীয় চ্যাম্পিয়ন — আন্তঃকলেজ বাংলা সাহিত্য ও আবৃত্তি প্রতিযোগিতা",
    description_en:
      "Awarded top honors in extempore speech and classical poetry recitation at the divisional cultural meet.",
    description_bn:
      "বিভাগীয় সাংস্কৃতিক প্রতিযোগিতায় উপস্থিত বক্তৃতা ও আবৃত্তিতে শ্রেষ্ঠত্ব অর্জন।",
    recipient_en: "EIC Cultural Forum",
    recipient_bn: "ইআইসি সাংস্কৃতিক ফোরাম",
    achievement_date: "2026-05-11",
    certificate_url: "/images/certificates/cert-division.svg",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "ach-dis-1",
    level: "district",
    title_en: "District Gold Trophy — Inter-College Athletics & Cricket Meet",
    title_bn: "জেলা গোল্ড ট্রফি — আন্তঃকলেজ ক্রীড়া ও ক্রিকেট প্রতিযোগিতা",
    description_en:
      "Evergreen Tigers lifted the District Championship Trophy with unbeaten group-stage performances.",
    description_bn:
      "অপরাজিত থেকে জেলা পর্যায়ের আন্তঃকলেজ ক্রিকেট ও অ্যাথলেটিক্স চ্যাম্পিয়নশিপ ট্রফি অর্জন।",
    recipient_en: "EIC Sports Contingent",
    recipient_bn: "ইআইসি ক্রীড়া দল",
    achievement_date: "2026-04-06",
    certificate_url: "/images/certificates/cert-district.svg",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "ach-dis-2",
    level: "district",
    title_en: "Best Science Wall-Magazine & Environmental Project Award",
    title_bn: "সেরা বিজ্ঞান দেয়ালিকা ও পরিবেশ প্রকল্প পুরস্কার",
    description_en:
      "Honored by the District Education Office during National Science Week for creative science communication.",
    description_bn:
      "জাতীয় বিজ্ঞান সপ্তাহে সৃজনশীল বিজ্ঞান উপস্থাপনার জন্য জেলা শিক্ষা অফিসের সম্মাননা।",
    recipient_en: "EIC Science Wing",
    recipient_bn: "ইআইসি বিজ্ঞান বিভাগ",
    achievement_date: "2026-03-22",
    certificate_url: "/images/certificates/cert-district.svg",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "ach-oth-1",
    level: "other",
    title_en: "Green & Eco-Friendly Educational Campus Recognition",
    title_bn: "সবুজ ও পরিবেশবান্ধব শিক্ষাঙ্গন বিশেষ সম্মাননা",
    description_en:
      "Commended for rainwater harvesting, solar campus lighting, and zero-plastic student awareness initiatives.",
    description_bn:
      "বৃষ্টির পানি সংরক্ষণ, সৌরবিদ্যুৎ ব্যবহার ও প্লাস্টিকমুক্ত সবুজ ক্যাম্পাস উদ্যোগের জন্য বিশেষ স্বীকৃতি।",
    recipient_en: "Evergreen Eco Initiative",
    recipient_bn: "এভারগ্রিন ইকো ক্লাব",
    achievement_date: "2026-02-15",
    certificate_url: "/images/certificates/cert-other.svg",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "ach-oth-2",
    level: "other",
    title_en: "Community Blood Donation & Winter Warmth Drive Citation",
    title_bn: "সামাজিক রক্তদান ও শীতবস্ত্র বিতরণ মানবিক সম্মাননা",
    description_en:
      "Recognized by local civic partners for organizing student-led humanitarian outreach across Dhaka North.",
    description_bn:
      "ঢাকা উত্তরা এলাকায় শিক্ষার্থীদের মানবিক ও স্বেচ্ছাসেবী কার্যক্রমের জন্য নাগরিক সম্মাননা।",
    recipient_en: "EIC Social Welfare Club",
    recipient_bn: "ইআইসি সমাজকল্যাণ ক্লাব",
    achievement_date: "2026-01-28",
    certificate_url: "/images/certificates/cert-other.svg",
    sort_order: 2,
    is_published: true,
  },
];

export const defaultPhotos: GalleryPhoto[] = [
  {
    id: "photo-1",
    title_en: "Main Academic Building & Evergreen Lawn",
    title_bn: "প্রধান একাডেমিক ভবন ও সবুজ চত্বর",
    category_en: "Campus",
    category_bn: "ক্যাম্পাস",
    caption_en: "Morning sunlight across the flagship academic facade and tree-lined campus walkway.",
    caption_bn: "প্রভাতের আলোয় প্রধান একাডেমিক ভবন ও বৃক্ষশোভিত চত্বর।",
    image_url: "/images/hero/campus-main.jpg",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "photo-2",
    title_en: "Central Digital Library & Reading Hall",
    title_bn: "কেন্দ্রীয় ডিজিটাল লাইব্রেরি ও পাঠকক্ষ",
    category_en: "Library",
    category_bn: "লাইব্রেরি",
    caption_en: "Modern study desks, oak bookshelves, and digital research stations.",
    caption_bn: "আধুনিক অধ্যয়ন কক্ষ, সমৃদ্ধ বইয়ের সংগ্রহ ও ডিজিটাল রিসার্চ স্টেশন।",
    image_url: "/images/hero/campus-library.jpg",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "photo-3",
    title_en: "College Courtyard & Auditorium Plaza",
    title_bn: "কলেজ প্রাঙ্গণ ও অডিটোরিয়াম প্লাজা",
    category_en: "Architecture",
    category_bn: "স্থাপত্য",
    caption_en: "Landscaped student gathering courtyard beside the main auditorium.",
    caption_bn: "প্রধান অডিটোরিয়ামের পাশে শিক্ষার্থীদের মনোরম মিলনমেলা প্রাঙ্গণ।",
    image_url: "/images/hero/campus-courtyard.jpg",
    sort_order: 3,
    is_published: true,
  },
  {
    id: "photo-4",
    title_en: "Robotics & STEM Innovation Laboratory",
    title_bn: "রোবটিক্স ও স্টেম ইনোভেশন ল্যাবরেটরি",
    category_en: "Laboratories",
    category_bn: "ল্যাবরেটরি",
    caption_en: "Equipped with 3D printers, microcontrollers, and collaborative engineering benches.",
    caption_bn: "থ্রিডি প্রিন্টার, মাইক্রোকন্ট্রোলার ও আধুনিক প্রকৌশল সরঞ্জামে সজ্জিত ল্যাব।",
    image_url: "/images/cards/clubs.jpg",
    sort_order: 4,
    is_published: true,
  },
  {
    id: "photo-5",
    title_en: "Admissions & Student Welcome Desk",
    title_bn: "ভর্তি ও শিক্ষার্থী অভ্যর্থনা ডেস্ক",
    category_en: "Facilities",
    category_bn: "সুবিধাসমূহ",
    caption_en: "Dedicated counseling and parent reception lounge inside the Administrative Block.",
    caption_bn: "প্রশাসনিক ভবনে অভিভাবক ও শিক্ষার্থীদের জন্য অভ্যর্থনা ও পরামর্শ কেন্দ্র।",
    image_url: "/images/cards/admission.jpg",
    sort_order: 5,
    is_published: true,
  },
  {
    id: "photo-6",
    title_en: "Smart Lecture Hall & Seminar Space",
    title_bn: "স্মার্ট লেকচার হল ও সেমিনার কক্ষ",
    category_en: "Academics",
    category_bn: "একাডেমিক",
    caption_en: "Daylit seminar rooms designed for interactive instruction and academic planning.",
    caption_bn: "ইন্টারেক্টিভ পাঠদান ও একাডেমিক সেমিনারের জন্য আধুনিক শ্রেণিকক্ষ।",
    image_url: "/images/cards/calendar.jpg",
    sort_order: 6,
    is_published: true,
  },
];

export const defaultVideos: GalleryVideo[] = [
  {
    id: "video-1",
    title_en: "Evergreen International College — Campus Tour & Vision Documentary",
    title_bn: "এভারগ্রিন ইন্টারন্যাশনাল কলেজ — ক্যাম্পাস ডকুমেন্টারি ও পরিচিতি",
    description_en:
      "An inside look at our academic blocks, laboratories, library, and student-centered campus culture in Bangladesh.",
    description_bn:
      "আমাদের একাডেমিক ভবন, আধুনিক ল্যাবরেটরি, লাইব্রেরি ও প্রাণবন্ত ক্যাম্পাস সংস্কৃতির এক ঝলক।",
    video_type: "youtube",
    video_url: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
    thumbnail_url: "/images/hero/campus-main.jpg",
    duration: "04:15",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "video-2",
    title_en: "Annual Science, Robotics & Innovation Fair Highlights",
    title_bn: "বার্ষিক বিজ্ঞান, রোবটিক্স ও উদ্ভাবন মেলার বিশেষ মুহূর্ত",
    description_en:
      "Explore student-built robotics prototypes, renewable energy demos, and Olympiad presentations.",
    description_bn:
      "শিক্ষার্থীদের তৈরি রোবটিক্স প্রজেক্ট, নবায়নযোগ্য জ্বালানি মডেল ও অলিম্পিয়াড উপস্থাপনার হাইলাইটস।",
    video_type: "youtube",
    video_url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    thumbnail_url: "/images/cards/clubs.jpg",
    duration: "03:42",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "video-3",
    title_en: "Digital Library & Academic Excellence Showcase",
    title_bn: "ডিজিটাল লাইব্রেরি ও একাডেমিক উৎকর্ষতা প্রদর্শনী",
    description_en:
      "Discover how EIC faculty and scholars utilize digital research resources and mentorship programs.",
    description_bn:
      "ইআইসি-র শিক্ষক ও শিক্ষার্থীরা কীভাবে ডিজিটাল রিসার্চ ও মেন্টরশিপ সুবিধা ব্যবহার করে এগিয়ে যাচ্ছে।",
    video_type: "youtube",
    video_url: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    thumbnail_url: "/images/hero/campus-library.jpg",
    duration: "02:58",
    sort_order: 3,
    is_published: true,
  },
];

export const defaultHomeData: CollegeHomeData = {
  settings: defaultSettings,
  heroSlides: defaultHeroSlides,
  promoCards: defaultPromoCards,
  personalities: defaultPersonalities,
  notices: defaultNotices,
  news: defaultNews,
  achievements: defaultAchievements,
  photos: defaultPhotos,
  videos: defaultVideos,
  visitors: {
    total_count: 148920,
    monthly_count: 12450,
    today_count: 342,
  },
  isSupabaseConnected: false,
};
