"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Clock,
  Facebook,
  Mail,
  MapPin,
  Phone,
  Users,
  Youtube,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText, uiStrings } from "@/lib/i18n";
import type { SiteSettings, VisitorStats } from "@/types/cms";

interface SiteFooterProps {
  settings: SiteSettings;
  initialVisitors: VisitorStats;
}

export default function SiteFooter({ settings, initialVisitors }: SiteFooterProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];
  const [visitors, setVisitors] = useState<VisitorStats>(initialVisitors);

  useEffect(() => {
    const visitedKey = "eic_session_counted";
    const alreadyCounted = sessionStorage.getItem(visitedKey);

    fetch("/api/visitors", {
      method: alreadyCounted ? "GET" : "POST",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.total_count === "number") {
          setVisitors(data);
          if (!alreadyCounted) {
            sessionStorage.setItem(visitedKey, "1");
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-footer-gradient text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Important Links */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 border-2 border-[#D9A441]">
                <img
                  src={settings.logo_url || "/images/eic-logo.jpg"}
                  alt={settings.short_name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-sm font-extrabold leading-tight text-white">
                  {pickText(lang, settings.college_name_en, settings.college_name_bn)}
                </h3>
                <p className="text-[11px] text-[#F3D37A] font-medium mt-0.5">
                  {pickText(lang, settings.tagline_en, settings.tagline_bn)}
                </p>
              </div>
            </div>

            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F3D37A] mb-3.5">
              {t.importantLinks}
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/administration" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.administration}
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.notice}
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.admission}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Academic Information */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F3D37A] mb-4">
              {t.academicInfo}
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/academic" className="hover:text-[#F3D37A] transition-colors">
                  • {lang === "bn" ? "একাডেমিক প্রোগ্রাম" : "Academic Programs"}
                </Link>
              </li>
              <li>
                <Link href="/academic#calendar" className="hover:text-[#F3D37A] transition-colors">
                  • {lang === "bn" ? "একাডেমিক ক্যালেন্ডার" : "Academic Calendar"}
                </Link>
              </li>
              <li>
                <Link href="/academic#clubs" className="hover:text-[#F3D37A] transition-colors">
                  • {lang === "bn" ? "শিক্ষার্থী ক্লাবসমূহ" : "Student Clubs"}
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.achievements}
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#F3D37A] transition-colors">
                  • {t.newsTitle}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#F3D37A] transition-colors">
                  • {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#F3D37A] transition-colors">
                  • {t.adminPortal}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Social Media & Visitor Counter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F3D37A] mb-4">
              {t.socialMedia}
            </h4>
            <div className="flex flex-col gap-2.5 mb-6">
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-white/10 hover:bg-[#2563EB] px-4 py-2.5 text-sm font-semibold transition-colors border border-white/10"
                >
                  <Facebook className="h-4 w-4 text-[#93C5FD]" />
                  <span>Facebook Official</span>
                </a>
              )}
              {settings.youtube_url && (
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-white/10 hover:bg-rose-600 px-4 py-2.5 text-sm font-semibold transition-colors border border-white/10"
                >
                  <Youtube className="h-4 w-4 text-rose-300" />
                  <span>YouTube Channel</span>
                </a>
              )}
            </div>

            {/* Visitor Counter Card */}
            <div className="rounded-2xl bg-black/25 border border-white/15 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F3D37A] mb-3">
                <Users className="h-4 w-4" />
                <span>{t.visitorCounter}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white/10 p-2">
                  <span className="block text-[10px] text-white/70">{t.visitorsToday}</span>
                  <span className="mt-0.5 block text-sm font-extrabold text-white">
                    {visitors.today_count.toLocaleString()}
                  </span>
                </div>
                <div className="rounded-xl bg-white/10 p-2">
                  <span className="block text-[10px] text-white/70">{t.visitorsMonth}</span>
                  <span className="mt-0.5 block text-sm font-extrabold text-white">
                    {visitors.monthly_count.toLocaleString()}
                  </span>
                </div>
                <div className="rounded-xl bg-[#D9A441]/20 border border-[#D9A441]/35 p-2">
                  <span className="block text-[10px] text-[#F3D37A]">{t.visitorsTotal}</span>
                  <span className="mt-0.5 block text-sm font-extrabold text-[#F3D37A]">
                    {visitors.total_count.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F3D37A] mb-4">
              {t.contactInfo}
            </h4>
            <ul className="space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D9A441] shrink-0 mt-1" />
                <span>{pickText(lang, settings.address_en, settings.address_bn)}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#D9A441] shrink-0" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#F3D37A] transition-colors"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#D9A441] shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#F3D37A] transition-colors break-all"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#D9A441] shrink-0" />
                <span>{pickText(lang, settings.office_hours_en, settings.office_hours_bn)}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Strip */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 py-4 text-xs text-white/70">
          <p>{pickText(lang, settings.copyright_en, settings.copyright_bn)}</p>
          <p className="text-[#F3D37A]/90 font-medium">
            {settings.eiin_number} • {pickText(lang, settings.tagline_en, settings.tagline_bn)}
          </p>
        </div>
      </div>
    </footer>
  );
}
