"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText } from "@/lib/i18n";
import type { HeroSlide, SiteSettings } from "@/types/cms";

interface HeroSliderProps {
  slides: HeroSlide[];
  settings: SiteSettings;
}

export default function HeroSlider({ slides, settings }: HeroSliderProps) {
  const { lang } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSlides = slides.length > 0 ? slides : [];

  useEffect(() => {
    if (paused || activeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, activeSlides.length]);

  if (activeSlides.length === 0) return null;

  const goTo = (index: number) => {
    setCurrent((index + activeSlides.length) % activeSlides.length);
  };

  const slide = activeSlides[current];

  return (
    <section
      aria-label="Campus Hero Slider"
      className="relative w-full h-[480px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-[#0B264A]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Slides */}
      {activeSlides.map((item, idx) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          }`}
        >
          <img
            src={item.image_url}
            alt={pickText(lang, item.title_en, item.title_bn)}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A36]/90 via-[#0B264A]/65 to-[#0B264A]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A36]/80 via-transparent to-black/20" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9A441]/50 bg-[#0B264A]/70 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#F3D37A] mb-5 shadow-lg">
            <Sparkles className="h-3.5 w-3.5 text-[#D9A441]" />
            <span>{pickText(lang, settings.tagline_en, settings.tagline_bn)}</span>
          </div>

          <blockquote className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.15] tracking-tight text-white drop-shadow-md">
            “{pickText(lang, slide.quote_en || settings.hero_quote_en, slide.quote_bn || settings.hero_quote_bn)}”
          </blockquote>

          <div className="mt-4 inline-block rounded-xl bg-black/35 backdrop-blur-sm border-l-4 border-[#D9A441] px-4 py-3">
            <p className="text-base sm:text-xl font-bold text-[#F3D37A]">
              {pickText(lang, slide.title_en, slide.title_bn)}
            </p>
            <p className="mt-1 text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
              {pickText(lang, slide.subtitle_en, slide.subtitle_bn)}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={slide.cta_primary_href || "/about"}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-glow-purple hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              <span>{pickText(lang, slide.cta_primary_label_en, slide.cta_primary_label_bn)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href={slide.cta_secondary_href || "/admission"}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-7 py-3.5 text-sm sm:text-base font-bold text-[#0B264A] shadow-lg hover:bg-[#F3D37A] hover:-translate-y-0.5 transition-all"
            >
              <GraduationCap className="h-5 w-5" />
              <span>{pickText(lang, slide.cta_secondary_label_en, slide.cta_secondary_label_bn)}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Controls */}
      {activeSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-white border border-white/25 backdrop-blur-md hover:bg-[#7650D8] transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-white border border-white/25 backdrop-blur-md hover:bg-[#7650D8] transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
            {activeSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === current
                    ? "w-9 bg-[#D9A441] shadow"
                    : "w-2.5 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
