"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Newspaper } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatDisplayDate, pickText, uiStrings } from "@/lib/i18n";
import type { NewsItem } from "@/types/cms";

interface NewsSectionProps {
  news: NewsItem[];
}

export default function NewsSection({ news }: NewsSectionProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];

  return (
    <section
      id="news"
      className="relative overflow-hidden bg-[#F5F1FF] py-16 sm:py-20"
    >
      {/* Decorative Soft Lavender Blobs */}
      <div className="pointer-events-none absolute top-12 left-10 h-64 w-64 rounded-full bg-[#7650D8]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#4778D8]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7650D8] to-[#4778D8] text-white shadow-glow-purple">
            <Newspaper className="h-6 w-6" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#123B70]">
            {t.newsTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            {t.newsSubtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {news.slice(0, 4).map((item) => {
            const title = pickText(lang, item.title_en, item.title_bn);
            const category = pickText(lang, item.category_en, item.category_bn);
            const excerpt = pickText(lang, item.excerpt_en, item.excerpt_bn);

            return (
              <article
                key={item.id}
                className="group flex flex-col sm:flex-row gap-4 rounded-2xl bg-white p-4 shadow-card border border-purple-100/80 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <Link
                  href={`/news/${item.slug}`}
                  className="relative h-48 sm:h-auto sm:w-44 md:w-48 shrink-0 overflow-hidden rounded-xl bg-slate-100"
                >
                  <img
                    src={item.image_url}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between py-1">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="rounded-full bg-[#F5F1FF] px-3 py-0.5 text-[11px] font-bold text-[#7650D8]">
                        {category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {formatDisplayDate(item.published_at, lang)}
                      </span>
                    </div>

                    <Link href={`/news/${item.slug}`}>
                      <h3 className="text-base sm:text-lg font-bold text-[#123B70] group-hover:text-[#7650D8] transition-colors line-clamp-2">
                        {title}
                      </h3>
                    </Link>

                    <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {excerpt}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href={`/news/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] hover:text-[#7650D8] transition-colors"
                    >
                      <span>{t.readMore}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All News Button */}
        <div className="mt-10 text-center">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-8 py-3.5 text-sm font-semibold text-white shadow-glow-purple hover:brightness-110 hover:-translate-y-0.5 transition-all"
          >
            <span>{t.viewAllNews}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
