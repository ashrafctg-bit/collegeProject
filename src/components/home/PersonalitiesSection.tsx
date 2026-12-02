"use client";

import React, { useState } from "react";
import { Award, MessageSquareQuote, ShieldCheck, User, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText, uiStrings } from "@/lib/i18n";
import type { Personality } from "@/types/cms";

interface PersonalitiesSectionProps {
  personalities: Personality[];
}

const themeClasses: Record<
  string,
  { bg: string; badge: string; border: string }
> = {
  navy: {
    bg: "from-[#0C2047] via-[#123B70] to-[#1A4B8C]",
    badge: "bg-[#D9A441] text-[#0B264A]",
    border: "border-[#D9A441]/40",
  },
  crimson: {
    bg: "from-[#540B14] via-[#7A1320] to-[#991B2C]",
    badge: "bg-[#D9A441] text-[#3B060D]",
    border: "border-[#D9A441]/40",
  },
  cyan: {
    bg: "from-[#074F6B] via-[#0B6E94] to-[#0E8BB8]",
    badge: "bg-[#F3D37A] text-[#063A4E]",
    border: "border-[#F3D37A]/40",
  },
  emerald: {
    bg: "from-[#0A4728] via-[#10663A] to-[#15804A]",
    badge: "bg-[#D9A441] text-[#06331C]",
    border: "border-[#D9A441]/40",
  },
};

export default function PersonalitiesSection({
  personalities,
}: PersonalitiesSectionProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];
  const [selected, setSelected] = useState<Personality | null>(null);

  const hasPlaceholders = personalities.some((p) => p.is_placeholder);

  return (
    <section
      id="personalities"
      className="relative overflow-hidden bg-gradient-to-br from-[#7650D8] via-[#6063D8] to-[#4778D8] py-16 sm:py-20 text-white"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D9A441]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md shadow-lg">
            <Award className="h-6 w-6 text-[#F3D37A]" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {t.personalitiesTitle}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-white/85">
            {t.personalitiesSubtitle}
          </p>
          {hasPlaceholders && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/20 border border-white/20 px-4 py-1 text-xs text-[#F3D37A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{t.placeholderNotice}</span>
            </div>
          )}
        </div>

        {/* 4 Profile Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {personalities.map((person) => {
            const theme = themeClasses[person.card_theme] || themeClasses.navy;
            const name = pickText(lang, person.name_en, person.name_bn);
            const designation = pickText(
              lang,
              person.designation_en,
              person.designation_bn
            );
            const bio = pickText(lang, person.bio_en, person.bio_bn);

            return (
              <article
                key={person.id}
                className={`group relative flex flex-col items-center rounded-2xl bg-gradient-to-b ${theme.bg} p-6 text-center shadow-2xl border ${theme.border} transition-all duration-300 hover:-translate-y-1.5`}
              >
                {/* Placeholder Label */}
                {person.is_placeholder && (
                  <span className="absolute top-3 right-3 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F3D37A] border border-white/20">
                    Placeholder
                  </span>
                )}

                {/* Circular Portrait Frame */}
                <div className="relative mt-2 mb-4 h-32 w-32 rounded-full p-1 bg-gradient-to-tr from-[#D9A441] via-[#F3D37A] to-[#D9A441] shadow-xl">
                  <div className="h-full w-full overflow-hidden rounded-full bg-slate-900/60 flex items-center justify-center">
                    {person.photo_url ? (
                      <img
                        src={person.photo_url}
                        alt={name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-white/75 p-2">
                        <User className="h-12 w-12 text-[#F3D37A]/80" />
                        <span className="mt-1 text-[9px] font-semibold uppercase tracking-widest text-white/60">
                          Portrait Slot
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Golden Ribbon Designation Banner */}
                <div
                  className={`-mt-2 mb-3 w-full rounded-lg px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider shadow-md ${theme.badge}`}
                >
                  {designation}
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {name}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-3 flex-1">
                  {bio}
                </p>

                <button
                  type="button"
                  onClick={() => setSelected(person)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  <MessageSquareQuote className="h-4 w-4 text-[#F3D37A]" />
                  <span>{t.readMessage}</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Personality Message Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 text-slate-800 shadow-2xl relative"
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

            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#D9A441] bg-[#123B70] flex items-center justify-center">
                {selected.photo_url ? (
                  <img
                    src={selected.photo_url}
                    alt={pickText(lang, selected.name_en, selected.name_bn)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User className="h-8 w-8 text-[#F3D37A]" />
                )}
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#F5F1FF] px-3 py-0.5 text-xs font-bold text-[#7650D8]">
                  {pickText(lang, selected.designation_en, selected.designation_bn)}
                </span>
                <h3 className="mt-1 text-xl font-bold text-[#123B70]">
                  {pickText(lang, selected.name_en, selected.name_bn)}
                </h3>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-[#F5F1FF] p-5 border border-[#7650D8]/15">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                “{pickText(lang, selected.message_en || selected.bio_en, selected.message_bn || selected.bio_bn)}”
              </p>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              {pickText(lang, selected.bio_en, selected.bio_bn)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
