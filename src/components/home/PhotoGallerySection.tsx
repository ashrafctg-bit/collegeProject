"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText, uiStrings } from "@/lib/i18n";
import type { GalleryPhoto } from "@/types/cms";

interface PhotoGallerySectionProps {
  photos: GalleryPhoto[];
  showViewAll?: boolean;
}

export default function PhotoGallerySection({
  photos,
  showViewAll = true,
}: PhotoGallerySectionProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const total = photos.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const activePhoto = photos[activeIndex];
  const prevPhoto = photos[prevIndex];
  const nextPhoto = photos[nextIndex];

  return (
    <section id="photo-gallery" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="sm:text-left text-center">
            <div className="mx-auto sm:mx-0 mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F1FF] text-[#7650D8] border border-purple-200">
              <Camera className="h-6 w-6" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#123B70]">
              {t.photoGalleryTitle}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              {t.photoGallerySubtitle}
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center gap-2 self-center sm:self-auto rounded-full border border-[#123B70]/20 bg-[#F5F1FF] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#123B70] hover:bg-[#123B70] hover:text-white transition-all"
            >
              <span>{t.viewAllPhotos}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Center-Focused Carousel */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-6 py-2">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="z-20 flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#123B70] shadow-lg border border-slate-200 hover:bg-[#7650D8] hover:text-white transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* 3-Card Stage */}
          <div className="relative flex w-full max-w-5xl items-center justify-center gap-4">
            {/* Left Preview */}
            {total > 2 && (
              <button
                type="button"
                onClick={prev}
                aria-label="Select previous photo"
                className="hidden md:block w-1/4 h-56 overflow-hidden rounded-2xl border border-slate-200 opacity-65 scale-95 hover:opacity-90 transition-all shadow-md"
              >
                <img
                  src={prevPhoto.image_url}
                  alt={pickText(lang, prevPhoto.title_en, prevPhoto.title_bn)}
                  className="h-full w-full object-cover"
                />
              </button>
            )}

            {/* Center Focused Frame */}
            <div className="relative w-full md:w-2/4 h-72 sm:h-96 overflow-hidden rounded-3xl border-4 border-white shadow-2xl ring-1 ring-purple-200 group">
              <img
                src={activePhoto.image_url}
                alt={pickText(lang, activePhoto.title_en, activePhoto.title_bn)}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B264A]/85 via-transparent to-black/10" />

              <button
                type="button"
                onClick={() => setLightboxIndex(activeIndex)}
                aria-label="Open image lightbox"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md border border-white/25 hover:bg-[#7650D8] transition-colors"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              <div
                onClick={() => setLightboxIndex(activeIndex)}
                className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white cursor-pointer"
              >
                <span className="inline-block rounded-full bg-[#D9A441] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0B264A] mb-2">
                  {pickText(lang, activePhoto.category_en, activePhoto.category_bn)}
                </span>
                <h3 className="text-base sm:text-xl font-bold leading-snug">
                  {pickText(lang, activePhoto.title_en, activePhoto.title_bn)}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/85 line-clamp-1">
                  {pickText(lang, activePhoto.caption_en, activePhoto.caption_bn)}
                </p>
              </div>
            </div>

            {/* Right Preview */}
            {total > 1 && (
              <button
                type="button"
                onClick={next}
                aria-label="Select next photo"
                className="hidden md:block w-1/4 h-56 overflow-hidden rounded-2xl border border-slate-200 opacity-65 scale-95 hover:opacity-90 transition-all shadow-md"
              >
                <img
                  src={nextPhoto.image_url}
                  alt={pickText(lang, nextPhoto.title_en, nextPhoto.title_bn)}
                  className="h-full w-full object-cover"
                />
              </button>
            )}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="z-20 flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#123B70] shadow-lg border border-slate-200 hover:bg-[#7650D8] hover:text-white transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Photo ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-8 bg-gradient-to-r from-[#7650D8] to-[#4778D8]"
                  : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.close}
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + total) % total);
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-8 rounded-full bg-white/15 p-3 text-white hover:bg-white/30"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-w-4xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[lightboxIndex].image_url}
              alt={pickText(
                lang,
                photos[lightboxIndex].title_en,
                photos[lightboxIndex].title_bn
              )}
              className="mx-auto max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-white">
              <h3 className="text-lg font-bold">
                {pickText(
                  lang,
                  photos[lightboxIndex].title_en,
                  photos[lightboxIndex].title_bn
                )}
              </h3>
              <p className="mt-1 text-sm text-white/75">
                {pickText(
                  lang,
                  photos[lightboxIndex].caption_en,
                  photos[lightboxIndex].caption_bn
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % total);
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 rounded-full bg-white/15 p-3 text-white hover:bg-white/30"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
