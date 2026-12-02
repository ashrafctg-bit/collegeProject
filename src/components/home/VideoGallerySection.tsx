"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Film, Play, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { pickText, uiStrings } from "@/lib/i18n";
import type { GalleryVideo } from "@/types/cms";

interface VideoGallerySectionProps {
  videos: GalleryVideo[];
  showViewAll?: boolean;
  limit?: number;
}

export function getYoutubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "");
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.includes("/embed/")) {
        return `${url}${url.includes("?") ? "&" : "?"}autoplay=1`;
      }
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export default function VideoGallerySection({
  videos,
  showViewAll = true,
  limit = 3,
}: VideoGallerySectionProps) {
  const { lang } = useLanguage();
  const t = uiStrings[lang];
  const [activeVideo, setActiveVideo] = useState<GalleryVideo | null>(null);

  const displayed = limit ? videos.slice(0, limit) : videos;

  return (
    <section id="video-gallery" className="bg-[#FAF8FF] py-16 sm:py-20 border-t border-purple-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="sm:text-left text-center">
            <div className="mx-auto sm:mx-0 mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
              <Film className="h-6 w-6" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#123B70]">
              {t.videoGalleryTitle}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              {t.videoGallerySubtitle}
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/gallery#videos"
              className="inline-flex items-center justify-center gap-2 self-center sm:self-auto rounded-full border border-[#123B70]/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#123B70] hover:bg-[#123B70] hover:text-white transition-all"
            >
              <span>{t.viewAllVideos}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* 3 Video Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayed.map((video) => {
            const title = pickText(lang, video.title_en, video.title_bn);
            const desc = pickText(lang, video.description_en, video.description_bn);

            return (
              <article
                key={video.id}
                onClick={() => setActiveVideo(video)}
                className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-card border border-slate-200/80 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                  <img
                    src={video.thumbnail_url}
                    alt={title}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600/95 text-white shadow-2xl ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-7 w-7 fill-current ml-1" />
                    </span>
                  </div>

                  {/* Duration */}
                  {video.duration && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Clock className="h-3 w-3 text-[#D9A441]" />
                      {video.duration}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="text-base sm:text-lg font-bold text-[#123B70] group-hover:text-[#7650D8] transition-colors line-clamp-2">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-3xl bg-[#0B1730] text-white shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <h3 className="text-sm sm:text-base font-bold line-clamp-1">
                {pickText(lang, activeVideo.title_en, activeVideo.title_bn)}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={t.close}
                className="rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {activeVideo.video_type === "youtube" &&
              getYoutubeEmbedUrl(activeVideo.video_url) ? (
                <iframe
                  src={getYoutubeEmbedUrl(activeVideo.video_url)!}
                  title={activeVideo.title_en}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <video
                  src={activeVideo.video_url}
                  controls
                  autoPlay
                  className="h-full w-full"
                />
              )}
            </div>

            <div className="p-5 text-xs sm:text-sm text-white/80">
              {pickText(lang, activeVideo.description_en, activeVideo.description_bn)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
