"use client";

import React, { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import FileUploader from "@/components/admin/FileUploader";
import { deleteTableRow, saveTableRow } from "@/components/admin/AdminHelpers";
import type {
  AchievementItem,
  AchievementLevel,
  GalleryPhoto,
  GalleryVideo,
  NewsItem,
} from "@/types/cms";

export function NewsManager({
  initialNews,
  onNotify,
}: {
  initialNews: NewsItem[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [items, setItems] = useState<NewsItem[]>(initialNews);

  const addNews = () => {
    const ts = Date.now();
    setItems([
      {
        id: `new-${ts}`,
        slug: `campus-news-${ts}`,
        title_en: "New College Announcement",
        title_bn: "নতুন কলেজ সংবাদ",
        category_en: "Campus",
        category_bn: "ক্যাম্পাস",
        excerpt_en: "Short summary...",
        excerpt_bn: "সংক্ষিপ্ত বিবরণ...",
        content_en: "Full article content...",
        content_bn: "বিস্তারিত সংবাদ...",
        image_url: "/images/hero/campus-main.jpg",
        published_at: new Date().toISOString().slice(0, 10),
        is_featured: true,
        is_published: true,
      },
      ...items,
    ]);
  };

  const updateItem = (idx: number, patch: Partial<NewsItem>) => {
    setItems((prev) => prev.map((n, i) => (i === idx ? { ...n, ...patch } : n)));
  };

  const saveItem = async (item: NewsItem, idx: number) => {
    const isNew = item.id.startsWith("new-") || item.id.startsWith("news-");
    const res = await saveTableRow(
      "news",
      item as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updateItem(idx, res.data as unknown as NewsItem);
      onNotify("News article saved.");
    } else {
      onNotify(res.error || "Could not save news.", true);
    }
  };

  const removeItem = async (item: NewsItem) => {
    if (!item.id.startsWith("new-") && !item.id.startsWith("news-")) {
      const res = await deleteTableRow("news", item.id);
      if (!res.ok) {
        onNotify(res.error || "Failed to delete news.", true);
        return;
      }
    }
    setItems((prev) => prev.filter((n) => n.id !== item.id));
    onNotify("News article deleted.");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#123B70]">News & Announcements ({items.length})</h2>
        <button
          type="button"
          onClick={addNews}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-4 py-2 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" />
          Publish News
        </button>
      </div>

      {items.map((item, idx) => (
        <div key={item.id} className="rounded-2xl bg-white p-5 shadow-card border border-slate-200 space-y-3">
          <div className="flex flex-col sm:flex-row gap-4">
            <img
              src={item.image_url}
              alt={item.title_en}
              className="h-24 w-full sm:w-36 rounded-xl object-cover border border-slate-200"
            />
            <div className="flex-1 space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  value={item.title_en}
                  onChange={(e) => updateItem(idx, { title_en: e.target.value })}
                  placeholder="Title (EN)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
                />
                <input
                  value={item.title_bn}
                  onChange={(e) => updateItem(idx, { title_bn: e.target.value })}
                  placeholder="Title (BN)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  value={item.category_en}
                  onChange={(e) => updateItem(idx, { category_en: e.target.value })}
                  placeholder="Category (EN)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  value={item.slug}
                  onChange={(e) => updateItem(idx, { slug: e.target.value })}
                  placeholder="URL Slug"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  type="date"
                  value={item.published_at}
                  onChange={(e) => updateItem(idx, { published_at: e.target.value })}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <textarea
                rows={2}
                value={item.excerpt_en}
                onChange={(e) => updateItem(idx, { excerpt_en: e.target.value })}
                placeholder="Excerpt (EN)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <FileUploader
                  bucket="college-media"
                  folder="news"
                  accept="image/*"
                  label="Upload Thumbnail"
                  onUploaded={(url) => updateItem(idx, { image_url: url })}
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => saveItem(item, idx)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-4 py-2 text-xs font-bold text-white"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item)}
                    className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AchievementsManager({
  initialAchievements,
  onNotify,
}: {
  initialAchievements: AchievementItem[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [items, setItems] = useState<AchievementItem[]>(initialAchievements);

  const addAchievement = () => {
    setItems([
      {
        id: `new-${Date.now()}`,
        level: "national",
        title_en: "New Academic Achievement",
        title_bn: "নতুন একাডেমিক অর্জন",
        description_en: "Achievement details...",
        description_bn: "অর্জনের বিবরণ...",
        recipient_en: "Evergreen International College",
        recipient_bn: "এভারগ্রিন ইন্টারন্যাশনাল কলেজ",
        achievement_date: new Date().toISOString().slice(0, 10),
        certificate_url: "/images/certificates/cert-national.svg",
        sort_order: 1,
        is_published: true,
      },
      ...items,
    ]);
  };

  const updateItem = (idx: number, patch: Partial<AchievementItem>) => {
    setItems((prev) => prev.map((a, i) => (i === idx ? { ...a, ...patch } : a)));
  };

  const saveItem = async (item: AchievementItem, idx: number) => {
    const isNew = item.id.startsWith("new-") || item.id.startsWith("ach-");
    const res = await saveTableRow(
      "achievements",
      item as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updateItem(idx, res.data as unknown as AchievementItem);
      onNotify("Achievement saved.");
    } else {
      onNotify(res.error || "Could not save achievement.", true);
    }
  };

  const removeItem = async (item: AchievementItem) => {
    if (!item.id.startsWith("new-") && !item.id.startsWith("ach-")) {
      const res = await deleteTableRow("achievements", item.id);
      if (!res.ok) {
        onNotify(res.error || "Failed to delete achievement.", true);
        return;
      }
    }
    setItems((prev) => prev.filter((a) => a.id !== item.id));
    onNotify("Achievement deleted.");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#123B70]">Achievements Showcase ({items.length})</h2>
        <button
          type="button"
          onClick={addAchievement}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9A441] px-4 py-2 text-xs font-bold text-[#0B264A]"
        >
          <Plus className="h-4 w-4" />
          Add Achievement
        </button>
      </div>

      {items.map((item, idx) => (
        <div key={item.id} className="rounded-2xl bg-white p-5 shadow-card border border-slate-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={item.level}
              onChange={(e) => updateItem(idx, { level: e.target.value as AchievementLevel })}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold"
            >
              <option value="international">International Level</option>
              <option value="national">National Level</option>
              <option value="division">Division Level</option>
              <option value="district">District Level</option>
              <option value="other">Other Achievements</option>
            </select>
            <input
              value={item.recipient_en}
              onChange={(e) => updateItem(idx, { recipient_en: e.target.value })}
              placeholder="Recipient / Team"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="date"
              value={item.achievement_date}
              onChange={(e) => updateItem(idx, { achievement_date: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={item.title_en}
              onChange={(e) => updateItem(idx, { title_en: e.target.value })}
              placeholder="Title (EN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
            />
            <input
              value={item.title_bn}
              onChange={(e) => updateItem(idx, { title_bn: e.target.value })}
              placeholder="Title (BN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <FileUploader
              bucket="college-media"
              folder="certificates"
              accept="image/*"
              label="Upload Certificate"
              onUploaded={(url) => updateItem(idx, { certificate_url: url })}
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => saveItem(item, idx)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-4 py-2 text-xs font-bold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </button>
              <button
                type="button"
                onClick={() => removeItem(item)}
                className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PhotoGalleryManager({
  initialPhotos,
  onNotify,
}: {
  initialPhotos: GalleryPhoto[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(initialPhotos);

  const addPhoto = () => {
    setPhotos([
      {
        id: `new-${Date.now()}`,
        title_en: "New Campus Photograph",
        title_bn: "নতুন ক্যাম্পাস ছবি",
        category_en: "Campus",
        category_bn: "ক্যাম্পাস",
        caption_en: "Campus highlight photograph",
        caption_bn: "ক্যাম্পাসের বিশেষ মুহূর্ত",
        image_url: "/images/hero/campus-courtyard.jpg",
        sort_order: photos.length + 1,
        is_published: true,
      },
      ...photos,
    ]);
  };

  const updatePhoto = (idx: number, patch: Partial<GalleryPhoto>) => {
    setPhotos((prev) => prev.map((p, i) => (i === idx ? { ...p, ...patch } : p)));
  };

  const savePhoto = async (photo: GalleryPhoto, idx: number) => {
    const isNew = photo.id.startsWith("new-") || photo.id.startsWith("photo-");
    const res = await saveTableRow(
      "gallery_photos",
      photo as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updatePhoto(idx, res.data as unknown as GalleryPhoto);
      onNotify("Photo saved to gallery.");
    } else {
      onNotify(res.error || "Could not save photo.", true);
    }
  };

  const removePhoto = async (photo: GalleryPhoto) => {
    if (!photo.id.startsWith("new-") && !photo.id.startsWith("photo-")) {
      const res = await deleteTableRow("gallery_photos", photo.id);
      if (!res.ok) {
        onNotify(res.error || "Failed to delete photo.", true);
        return;
      }
    }
    setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
    onNotify("Photo removed.");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#123B70]">Photo Gallery ({photos.length})</h2>
        <button
          type="button"
          onClick={addPhoto}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Photo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {photos.map((photo, idx) => (
          <div key={photo.id} className="rounded-2xl bg-white p-4 shadow-card border border-slate-200 space-y-3">
            <img
              src={photo.image_url}
              alt={photo.title_en}
              className="h-40 w-full rounded-xl object-cover border border-slate-100"
            />
            <input
              value={photo.title_en}
              onChange={(e) => updatePhoto(idx, { title_en: e.target.value })}
              placeholder="Title (EN)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
            />
            <input
              value={photo.title_bn}
              onChange={(e) => updatePhoto(idx, { title_bn: e.target.value })}
              placeholder="Title (BN)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <FileUploader
                bucket="college-media"
                folder="gallery"
                accept="image/*"
                label="Upload Photo"
                onUploaded={(url) => updatePhoto(idx, { image_url: url })}
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => savePhoto(photo, idx)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#7650D8] px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => removePhoto(photo)}
                  className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VideoGalleryManager({
  initialVideos,
  onNotify,
}: {
  initialVideos: GalleryVideo[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [videos, setVideos] = useState<GalleryVideo[]>(initialVideos);

  const addVideo = () => {
    setVideos([
      {
        id: `new-${Date.now()}`,
        title_en: "New Campus Video",
        title_bn: "নতুন ক্যাম্পাস ভিডিও",
        description_en: "Video description...",
        description_bn: "ভিডিও বিবরণ...",
        video_type: "youtube",
        video_url: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
        thumbnail_url: "/images/hero/campus-main.jpg",
        duration: "03:30",
        sort_order: videos.length + 1,
        is_published: true,
      },
      ...videos,
    ]);
  };

  const updateVideo = (idx: number, patch: Partial<GalleryVideo>) => {
    setVideos((prev) => prev.map((v, i) => (i === idx ? { ...v, ...patch } : v)));
  };

  const saveVideo = async (video: GalleryVideo, idx: number) => {
    const isNew = video.id.startsWith("new-") || video.id.startsWith("video-");
    const res = await saveTableRow(
      "gallery_videos",
      video as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updateVideo(idx, res.data as unknown as GalleryVideo);
      onNotify("Video saved.");
    } else {
      onNotify(res.error || "Could not save video.", true);
    }
  };

  const removeVideo = async (video: GalleryVideo) => {
    if (!video.id.startsWith("new-") && !video.id.startsWith("video-")) {
      const res = await deleteTableRow("gallery_videos", video.id);
      if (!res.ok) {
        onNotify(res.error || "Failed to delete video.", true);
        return;
      }
    }
    setVideos((prev) => prev.filter((v) => v.id !== video.id));
    onNotify("Video removed.");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#123B70]">Video Gallery ({videos.length})</h2>
        <button
          type="button"
          onClick={addVideo}
          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Video
        </button>
      </div>

      {videos.map((video, idx) => (
        <div key={video.id} className="rounded-2xl bg-white p-5 shadow-card border border-slate-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={video.video_type}
              onChange={(e) =>
                updateVideo(idx, { video_type: e.target.value as "youtube" | "upload" })
              }
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold"
            >
              <option value="youtube">YouTube Link</option>
              <option value="upload">Uploaded Video File</option>
            </select>
            <input
              value={video.video_url}
              onChange={(e) => updateVideo(idx, { video_url: e.target.value })}
              placeholder="YouTube URL or Video File URL"
              className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={video.title_en}
              onChange={(e) => updateVideo(idx, { title_en: e.target.value })}
              placeholder="Video Title (EN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
            />
            <input
              value={video.title_bn}
              onChange={(e) => updateVideo(idx, { title_bn: e.target.value })}
              placeholder="Video Title (BN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <FileUploader
                bucket="college-media"
                folder="video-thumbnails"
                accept="image/*"
                label="Upload Thumbnail"
                onUploaded={(url) => updateVideo(idx, { thumbnail_url: url })}
              />
              <FileUploader
                bucket="college-media"
                folder="videos"
                accept="video/*"
                label="Upload MP4 Video"
                onUploaded={(url) =>
                  updateVideo(idx, { video_type: "upload", video_url: url })
                }
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => saveVideo(video, idx)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-4 py-2 text-xs font-bold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </button>
              <button
                type="button"
                onClick={() => removeVideo(video)}
                className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
