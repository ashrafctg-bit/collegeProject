"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Calendar, Medal, Trophy, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatDisplayDate, pickText, uiStrings } from "@/lib/i18n";
import type { AchievementItem, AchievementLevel } from "@/types/cms";

interface AchievementsSectionProps {
  achievements: AchievementItem[];
  showViewAll?: boolean;
  limitPerCategory?: number;
}

const levelOrder: {
  key: AchievementLevel;
  badgeBg: string;
  accentText: string;
  ring: string;
  number: string;
}[] = [
  {
    key: "international",
    badgeBg: "bg-gradient-to-br from-[#7650D8] to-[#4778D8]",
    accentText: "text-[#7650D8]",
    ring: "border-purple-200",
    number: "1",
  },
  {
    key: "national",
    badgeBg: "bg-gradient-to-br from-[#2563EB] to-[#123B70]",
    accentText: "text-[#2563EB]",
    ring: "border-blue-200",
    number: "2",
  },
  {
    key: "division",
    badgeBg: "bg-gradient-to-br from-[#059669] to-[#047857]",
    accentText: "text-emerald-700",
    ring: "border-emerald-200",
    number: "3",
  },
  {
    key: "district",
    badgeBg: "bg-gradient-to-br from-[#D9A441] to-[#B88424]",
    accentText: "text-amber-700",
    ring: "border-amber-200",
    number: "4",
  },
  {
    key: "other",
    badgeBg: "bg-gradient-to-br from-rose-500 to-pink-600",
    accentText: "text-rose-700",
    ring: "border-rose-200",
    number: "5",
  },
];

export default function AchievementsSection({
  achievements,
  showViewAll = true,
  limitPerCategory = 2,
}: AchievementsSectionProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F1FF] via-[#EDE6FF] to-[#F5F1FF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7650D8] to-[#4778D8] text-white shadow-glow-purple">
            <Trophy className="h-6 w-6 text-[#F3D37A]" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#123B70]">
            {t.achievementsTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            {t.achievementsSubtitle}
          </p>
        </div>

        {/* 5 Categorized Containers */}
        <div className="space-y-6">
          {levelOrder.map((lvl) => {
            const items = achievements.filter((a) => a.level === lvl.key);
            if (items.length === 0) return null;

            const displayed = limitPerCategory ? items.slice(0, limitPerCategory) : items;

            return (
              <div
                key={lvl.key}
                className="rounded-3xl bg-white/95 p-5 sm:p-6 shadow-card border border-purple-100"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow ${lvl.badgeBg}`}
                  >
                    {lvl.number}
                  </span>
                  <Medal className={`h-5 w-5 ${lvl.accentText}`} />
                  <h3 className="text-lg sm:text-xl font-bold text-[#123B70]">
                    {t.levelLabels[lvl.key]}
                  </h3>
                </div>

                {/* Achievement Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayed.map((ach) => {
                    const title = pickText(lang, ach.title_en, ach.title_bn);
                    const desc = pickText(lang, ach.description_en, ach.description_bn);
                    const recipient = pickText(lang, ach.recipient_en, ach.recipient_bn);

                    return (
                      <button
                        key={ach.id}
                        type="button"
                        onClick={() => setSelected(ach)}
                        className={`group text-left flex flex-col sm:flex-row gap-4 rounded-2xl border ${lvl.ring} bg-slate-50/60 p-3.5 hover:bg-white hover:shadow-md transition-all`}
                      >
                        <div className="h-28 sm:h-24 w-full sm:w-36 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
                          <img
                            src={ach.certificate_url}
                            alt={title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500 mb-1">
                            <Calendar className="h-3.5 w-3.5 text-[#D9A441]" />
                            <span>{formatDisplayDate(ach.achievement_date, lang)}</span>
                            <span>•</span>
                            <span className={`truncate ${lvl.accentText}`}>{recipient}</span>
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-[#123B70] group-hover:text-[#7650D8] transition-colors line-clamp-2">
                            {title}
                          </h4>
                          <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        {showViewAll && (
          <div className="mt-10 text-center">
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-8 py-3.5 text-sm font-semibold text-white shadow-glow-purple hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              <span>{t.viewAllAchievements}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Achievement / Certificate Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={t.close}
              className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              <img
                src={selected.certificate_url}
                alt={pickText(lang, selected.title_en, selected.title_bn)}
                className="max-h-72 w-full object-contain mx-auto"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F1FF] px-3 py-1 font-bold text-[#7650D8]">
                <Award className="h-3.5 w-3.5" />
                {t.levelLabels[selected.level]}
              </span>
              <span>{formatDisplayDate(selected.achievement_date, lang)}</span>
              <span>•</span>
              <span className="font-semibold text-[#123B70]">
                {pickText(lang, selected.recipient_en, selected.recipient_bn)}
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-[#123B70]">
              {pickText(lang, selected.title_en, selected.title_bn)}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {pickText(lang, selected.description_en, selected.description_bn)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
