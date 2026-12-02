"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Facebook,
  Globe,
  GraduationCap,
  Lock,
  Mail,
  Megaphone,
  Menu,
  Phone,
  Search,
  X,
  Youtube,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText, uiStrings } from "@/lib/i18n";
import type { AchievementItem, NewsItem, NoticeItem, SiteSettings } from "@/types/cms";

interface SiteHeaderProps {
  settings: SiteSettings;
  notices?: NoticeItem[];
  news?: NewsItem[];
  achievements?: AchievementItem[];
}

export default function SiteHeader({
  settings,
  notices = [],
  news = [],
  achievements = [],
}: SiteHeaderProps) {
  const { lang, setLang } = useLanguage();
  const pathname = usePathname();
  const t = uiStrings[lang];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 90);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { id: string; type: string; title: string; href: string }[] = [];

    notices.forEach((n) => {
      const title = pickText(lang, n.title_en, n.title_bn);
      if (
        n.title_en.toLowerCase().includes(q) ||
        n.title_bn.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
      ) {
        results.push({ id: n.id, type: t.nav.notice, title, href: "/notices" });
      }
    });

    news.forEach((item) => {
      const title = pickText(lang, item.title_en, item.title_bn);
      if (item.title_en.toLowerCase().includes(q) || item.title_bn.toLowerCase().includes(q)) {
        results.push({ id: item.id, type: t.newsTitle, title, href: `/news/${item.slug}` });
      }
    });

    achievements.forEach((a) => {
      const title = pickText(lang, a.title_en, a.title_bn);
      if (a.title_en.toLowerCase().includes(q) || a.title_bn.toLowerCase().includes(q)) {
        results.push({ id: a.id, type: t.nav.achievements, title, href: "/achievements" });
      }
    });

    return results.slice(0, 8);
  }, [searchQuery, notices, news, achievements, lang, t]);

  const navItems = [
    { key: "home", label: t.nav.home, href: "/" },
    { key: "about", label: t.nav.about, href: "/about", dropdown: t.dropdowns.about },
    {
      key: "administration",
      label: t.nav.administration,
      href: "/administration",
      dropdown: t.dropdowns.administration,
    },
    { key: "academic", label: t.nav.academic, href: "/academic", dropdown: t.dropdowns.academic },
    { key: "admission", label: t.nav.admission, href: "/admission" },
    { key: "notice", label: t.nav.notice, href: "/notices" },
    { key: "achievements", label: t.nav.achievements, href: "/achievements" },
    { key: "gallery", label: t.nav.gallery, href: "/gallery", dropdown: t.dropdowns.gallery },
    { key: "contact", label: t.nav.contact, href: "/contact" },
  ];

  const tickerNotices = notices.slice(0, 5);

  return (
    <>
      <header className="w-full bg-white">
        {/* Top Utility Contact Strip */}
        <div className="bg-[#0B264A] text-white/90 text-xs border-b border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-[#D9A441] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#D9A441]" />
                <span>{settings.phone}</span>
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#D9A441] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#D9A441]" />
                <span>{settings.email}</span>
              </a>
              <span className="hidden md:inline-flex items-center gap-1.5 text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
                {settings.eiin_number} • Est. {settings.established_year}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <div
                className="inline-flex items-center rounded-full bg-white/10 p-0.5 border border-white/15"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-all ${
                    lang === "en"
                      ? "bg-[#D9A441] text-[#0B264A] shadow-sm"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-all ${
                    lang === "bn"
                      ? "bg-[#D9A441] text-[#0B264A] shadow-sm"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  বাংলা
                </button>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                {settings.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="rounded-full bg-white/10 p-1.5 hover:bg-[#2563EB] transition-colors"
                  >
                    <Facebook className="h-3 w-3" />
                  </a>
                )}
                {settings.youtube_url && (
                  <a
                    href={settings.youtube_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="rounded-full bg-white/10 p-1.5 hover:bg-red-600 transition-colors"
                  >
                    <Youtube className="h-3 w-3" />
                  </a>
                )}
              </div>

              <Link
                href="/admin"
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90 hover:bg-white/20 transition-colors"
              >
                <Lock className="h-3 w-3 text-[#D9A441]" />
                <span className="hidden sm:inline">{t.adminPortal}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Institutional Branding Header */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 md:py-4">
          <Link href="/" className="flex items-center gap-3.5 sm:gap-4 group">
            <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#D9A441]/60 bg-white shadow-sm group-hover:scale-105 transition-transform">
              <img
                src={settings.logo_url || "/images/eic-logo.jpg"}
                alt={pickText(lang, settings.college_name_en, settings.college_name_bn)}
                className="h-full w-full object-contain p-0.5"
              />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-[#123B70] leading-tight">
                {pickText(lang, settings.college_name_en, settings.college_name_bn)}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#7650D8] tracking-wide mt-0.5">
                {pickText(lang, settings.tagline_en, settings.tagline_bn)}
              </p>
              <p className="hidden sm:block text-xs text-slate-500 mt-0.5">
                {pickText(lang, settings.address_en, settings.address_bn)}
              </p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-3">
            {settings.admission_open && (
              <div className="rounded-xl border border-[#7650D8]/20 bg-[#F5F1FF] px-3.5 py-2 text-right">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7650D8]">
                  {lang === "bn" ? "ভর্তি চলছে" : "Admissions Open"}
                </span>
                <span className="text-xs font-semibold text-[#123B70]">
                  {pickText(lang, settings.admission_banner_en, settings.admission_banner_bn)}
                </span>
              </div>
            )}
            <Link
              href="/admission"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:brightness-105 transition-all"
            >
              <GraduationCap className="h-4 w-4 text-[#F3D37A]" />
              <span>{t.admissionNow}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Sticky Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`sticky top-0 z-40 w-full bg-[#123B70] text-white border-b-2 border-[#D9A441] transition-shadow ${
          isScrolled ? "shadow-xl" : "shadow-md"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          {/* Compact logo when scrolled on desktop */}
          <Link
            href="/"
            className={`flex items-center gap-2 py-2 lg:py-0 transition-all ${
              isScrolled ? "lg:flex" : "lg:hidden"
            }`}
          >
            <img
              src={settings.logo_url || "/images/eic-logo.jpg"}
              alt={settings.short_name}
              className="h-8 w-8 rounded-full bg-white object-contain p-0.5"
            />
            <span className="font-bold text-sm tracking-wide text-white">
              {settings.short_name}
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);

              return (
                <li
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.key)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 px-3.5 py-3.5 text-[13px] font-semibold tracking-wide transition-colors ${
                      isActive
                        ? "bg-white/15 text-[#F3D37A]"
                        : "text-white/95 hover:bg-white/10 hover:text-[#F3D37A]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasDropdown && <ChevronDown className="h-3.5 w-3.5 opacity-80" />}
                  </Link>

                  {hasDropdown && openDropdown === item.key && (
                    <div className="absolute left-0 top-full w-60 rounded-b-xl bg-white py-2 text-slate-800 shadow-2xl border border-slate-100 z-50">
                      {item.dropdown!.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm font-medium text-[#123B70] hover:bg-[#F5F1FF] hover:text-[#7650D8] transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2 py-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              title="Switch Language"
            >
              <Globe className="h-3.5 w-3.5 text-[#D9A441]" />
              <span>{lang === "en" ? "বাংলা" : "English"}</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/admission"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#D9A441] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B264A] shadow hover:bg-[#F3D37A] transition-colors"
            >
              {t.admissionBtn}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white lg:hidden hover:bg-white/20"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0B264A] border-t border-white/10 px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {navItems.map((item) => (
              <div key={item.key} className="border-b border-white/10 pb-1">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-2.5 text-sm font-semibold text-white hover:text-[#D9A441]"
                >
                  <span>{item.label}</span>
                </Link>
                {item.dropdown && (
                  <div className="pl-4 pb-2 space-y-1">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-xs text-white/75 hover:text-[#F3D37A]"
                      >
                        • {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3">
              <Link
                href="/admission"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-xl bg-[#D9A441] py-2.5 text-center text-sm font-bold text-[#0B264A]"
              >
                {t.admissionNow}
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Subtle Latest Notice Ticker Strip */}
      {tickerNotices.length > 0 && (
        <div className="w-full bg-[#F5F1FF] border-b border-[#7650D8]/15 text-xs">
          <div className="mx-auto flex max-w-7xl items-center overflow-hidden px-4 py-1.5">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white mr-3">
              <Megaphone className="h-3 w-3" />
              {t.topNoticeLabel}
            </span>
            <div className="relative flex-1 overflow-hidden">
              <div className="animate-ticker gap-10">
                {[...tickerNotices, ...tickerNotices].map((notice, idx) => (
                  <Link
                    key={`${notice.id}-${idx}`}
                    href="/notices"
                    className="inline-flex items-center gap-2 text-[#123B70] font-medium hover:text-[#7650D8] transition-colors mr-10"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" />
                    <span>{pickText(lang, notice.title_en, notice.title_bn)}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/60 backdrop-blur-sm p-4 pt-20"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
              <Search className="h-5 w-5 text-[#7650D8]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full text-sm sm:text-base text-slate-800 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-4">
              {!searchQuery.trim() ? (
                <div className="text-xs text-slate-500 py-4 text-center">
                  {t.searchTitle}: {t.nav.notice}, {t.newsTitle}, {t.nav.achievements}
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-sm text-slate-500 py-6 text-center">
                  {t.searchNoResults}
                </div>
              ) : (
                <ul className="space-y-2">
                  {searchResults.map((res) => (
                    <li key={`${res.type}-${res.id}`}>
                      <Link
                        href={res.href}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3 hover:bg-[#F5F1FF] transition-colors"
                      >
                        <span className="text-sm font-medium text-[#123B70] line-clamp-1">
                          {res.title}
                        </span>
                        <span className="ml-3 shrink-0 rounded-full bg-[#7650D8]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#7650D8]">
                          {res.type}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
