"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Calendar,
  Download,
  Eye,
  FileText,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatDisplayDate, pickText, uiStrings } from "@/lib/i18n";
import type { NoticeCategory, NoticeItem } from "@/types/cms";

interface NoticeBoardSectionProps {
  notices: NoticeItem[];
  showViewAll?: boolean;
  limit?: number;
}

const categoryColors: Record<
  NoticeCategory,
  { bar: string; badge: string; dot: string }
> = {
  Academic: {
    bar: "bg-[#2563EB]",
    badge: "bg-blue-50 text-[#2563EB] border-blue-200",
    dot: "bg-[#2563EB]",
  },
  Admission: {
    bar: "bg-[#7650D8]",
    badge: "bg-[#F5F1FF] text-[#7650D8] border-purple-200",
    dot: "bg-[#7650D8]",
  },
  Examination: {
    bar: "bg-[#D9A441]",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-[#D9A441]",
  },
  Administration: {
    bar: "bg-[#059669]",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-[#059669]",
  },
  Events: {
    bar: "bg-rose-500",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    dot: "bg-rose-500",
  },
};

const categories: ("All" | NoticeCategory)[] = [
  "All",
  "Academic",
  "Admission",
  "Examination",
  "Administration",
  "Events",
];

export default function NoticeBoardSection({
  notices,
  showViewAll = true,
  limit = 6,
}: NoticeBoardSectionProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];

  const [selectedCategory, setSelectedCategory] = useState<"All" | NoticeCategory>("All");
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null);

  const filteredNotices = useMemo(() => {
    const list =
      selectedCategory === "All"
        ? notices
        : notices.filter((n) => n.category === selectedCategory);
    return limit ? list.slice(0, limit) : list;
  }, [notices, selectedCategory, limit]);

  return (
    <section id="notices" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-md">
              <BellRing className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B70]">
                {t.noticeBoardTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {t.noticeBoardSubtitle}
              </p>
            </div>
          </div>

          {showViewAll && (
            <Link
              href="/notices"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#123B70]/20 bg-[#F5F1FF] px-5 py-2 text-xs sm:text-sm font-semibold text-[#123B70] hover:bg-[#123B70] hover:text-white transition-all"
            >
              <span>{t.viewAllNotices}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#123B70] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-[#F5F1FF] hover:text-[#7650D8]"
                }`}
              >
                {cat === "All" ? t.allCategories : cat}
              </button>
            );
          })}
        </div>

        {/* Notice Rows Card */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-card overflow-hidden divide-y divide-slate-100">
          {filteredNotices.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              {t.noNotices}
            </div>
          ) : (
            filteredNotices.map((notice) => {
              const style = categoryColors[notice.category] || categoryColors.Academic;
              const title = pickText(lang, notice.title_en, notice.title_bn);
              const pdfHref = notice.pdf_url || `/api/notices/${notice.id}/pdf`;

              return (
                <div
                  key={notice.id}
                  className="group relative flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 sm:px-6 hover:bg-[#FAF8FF] transition-colors"
                >
                  {/* Colored Left Indicator */}
                  <span
                    className={`absolute left-0 top-2 bottom-2 w-1.5 rounded-r-full ${style.bar}`}
                  />

                  <div className="flex items-start gap-4 pl-2">
                    <div className="mt-0.5 hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#123B70] group-hover:bg-white group-hover:shadow-sm transition-all">
                      <FileText className="h-5 w-5" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                          {notice.category}
                        </span>

                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {formatDisplayDate(notice.published_at, lang)}
                        </span>

                        {notice.is_important && (
                          <span className="inline-flex items-center rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                            {t.importantBadge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-[#123B70] group-hover:text-[#7650D8] transition-colors">
                        {title}
                      </h3>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2.5 pl-2 md:pl-0 shrink-0">
                    <a
                      href={pdfHref}
                      target="_blank"
                      rel="noreferrer"
                      download={notice.pdf_filename || `${notice.id}.pdf`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 border border-rose-200 hover:bg-rose-600 hover:text-white transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{t.downloadPdf}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveNotice(notice)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#123B70] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] transition-colors shadow-sm"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{t.viewDetails}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Notice Details Modal */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveNotice(null)}
              aria-label={t.close}
              className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="rounded-full bg-[#F5F1FF] px-3 py-1 text-xs font-bold text-[#7650D8]">
                {activeNotice.category}
              </span>
              <span className="text-xs text-slate-500">
                {t.publishedOn}: {formatDisplayDate(activeNotice.published_at, lang)}
              </span>
              {activeNotice.is_important && (
                <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                  {t.importantBadge}
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#123B70] leading-snug">
              {pickText(lang, activeNotice.title_en, activeNotice.title_bn)}
            </h3>

            <div className="mt-5 whitespace-pre-line rounded-2xl bg-slate-50 p-5 text-sm sm:text-base text-slate-700 leading-relaxed border border-slate-100">
              {pickText(
                lang,
                activeNotice.content_en || activeNotice.summary_en,
                activeNotice.content_bn || activeNotice.summary_bn
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <a
                href={activeNotice.pdf_url || `/api/notices/${activeNotice.id}/pdf`}
                target="_blank"
                rel="noreferrer"
                download={activeNotice.pdf_filename || `${activeNotice.id}.pdf`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-5 py-2.5 text-sm font-semibold text-white shadow hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadPdf}</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
