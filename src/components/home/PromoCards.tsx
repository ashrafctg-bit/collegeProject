"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Compass, GraduationCap, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText } from "@/lib/i18n";
import type { PromoCard } from "@/types/cms";

interface PromoCardsProps {
  cards: PromoCard[];
}

function getCardIcon(iconName: string) {
  switch (iconName) {
    case "CalendarDays":
      return CalendarDays;
    case "Sparkles":
      return Sparkles;
    case "Compass":
      return Compass;
    default:
      return GraduationCap;
  }
}

export default function PromoCards({ cards }: PromoCardsProps) {
  const { lang } = useLanguage();

  return (
    <section aria-label="Quick Access Promotional Cards" className="w-full bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {cards.slice(0, 4).map((card) => {
          const Icon = getCardIcon(card.icon_name);

          return (
            <div
              key={card.id}
              className="group relative flex min-h-[290px] sm:min-h-[320px] flex-col justify-between overflow-hidden p-7 text-white"
            >
              {/* Background Image */}
              <img
                src={card.image_url}
                alt={pickText(lang, card.title_en, card.title_bn)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Rich Colored Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(155deg, ${card.overlay_from} 0%, ${card.overlay_to} 100%)`,
                }}
              />

              {/* Decorative Icon Watermark */}
              <Icon className="absolute -right-5 -bottom-5 h-36 w-36 text-white/10 rotate-12 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />

              {/* Top Icon + Heading */}
              <div className="relative z-10">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 shadow-inner">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide drop-shadow-sm">
                  {pickText(lang, card.title_en, card.title_bn)}
                </h2>
                <p className="mt-2.5 text-sm text-white/90 leading-relaxed line-clamp-3">
                  {pickText(lang, card.description_en, card.description_bn)}
                </p>
              </div>

              {/* Bottom CTA */}
              <div className="relative z-10 mt-6">
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-all group-hover:gap-3 group-hover:shadow-xl"
                  style={{ color: card.accent_color || "#123B70" }}
                >
                  <span>{pickText(lang, card.button_label_en, card.button_label_bn)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
