"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText, uiStrings } from "@/lib/i18n";

interface PageBannerProps {
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  breadcrumbEn: string;
  breadcrumbBn: string;
}

export default function PageBanner({
  titleEn,
  titleBn,
  subtitleEn,
  subtitleBn,
  breadcrumbEn,
  breadcrumbBn,
}: PageBannerProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];

  return (
    <section className="relative overflow-hidden bg-navy-gradient py-14 sm:py-18 text-white">
      <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#7650D8]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#D9A441]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#F3D37A] mb-3">
          <Link href="/" className="hover:underline">
            {t.nav.home}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>{pickText(lang, breadcrumbEn, breadcrumbBn)}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
          {pickText(lang, titleEn, titleBn)}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/85 leading-relaxed">
          {pickText(lang, subtitleEn, subtitleBn)}
        </p>
      </div>
    </section>
  );
}
