"use client";

import React, { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import FileUploader from "@/components/admin/FileUploader";
import { deleteTableRow, saveTableRow } from "@/components/admin/AdminHelpers";
import type { HeroSlide, PromoCard, SiteSettings } from "@/types/cms";

export function SettingsManager({
  initialSettings,
  onNotify,
}: {
  initialSettings: SiteSettings;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await saveTableRow(
      "site_settings",
      { ...form, id: form.id || "default-settings" },
      false
    );
    setSaving(false);
    if (res.ok) onNotify("College settings & footer information updated.");
    else onNotify(res.error || "Failed to save settings.", true);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 rounded-2xl bg-white p-6 shadow-card border border-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#123B70]">
            College Identity, Logo & Footer Settings
          </h2>
          <p className="text-xs text-slate-500">
            Updates Header, Hero quote fallback, Contact details, Social links & Footer.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-5 py-2.5 text-xs font-bold text-white shadow hover:brightness-110 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Settings"}</span>
        </button>
      </div>

      {/* Logo Upload */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl bg-[#FAF8FF] p-4 border border-purple-100">
        <img
          src={form.logo_url || "/images/eic-logo.jpg"}
          alt="Logo preview"
          className="h-16 w-16 rounded-full border-2 border-[#D9A441] bg-white object-contain p-0.5"
        />
        <div className="flex-1 space-y-2 w-full">
          <label className="block text-xs font-bold text-[#123B70]">Logo URL</label>
          <input
            value={form.logo_url}
            onChange={(e) => setForm({ ...form, logo_url: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
          />
          <FileUploader
            bucket="college-media"
            folder="branding"
            accept="image/*"
            label="Upload New Logo"
            onUploaded={(url) => setForm({ ...form, logo_url: url })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">College Name (English)</label>
          <input
            value={form.college_name_en}
            onChange={(e) => setForm({ ...form, college_name_en: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">College Name (Bangla)</label>
          <input
            value={form.college_name_bn}
            onChange={(e) => setForm({ ...form, college_name_bn: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Tagline (English)</label>
          <input
            value={form.tagline_en}
            onChange={(e) => setForm({ ...form, tagline_en: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Tagline (Bangla)</label>
          <input
            value={form.tagline_bn}
            onChange={(e) => setForm({ ...form, tagline_bn: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Phone</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Email</label>
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Address (English)</label>
          <input
            value={form.address_en}
            onChange={(e) => setForm({ ...form, address_en: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Address (Bangla)</label>
          <input
            value={form.address_bn}
            onChange={(e) => setForm({ ...form, address_bn: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Facebook URL</label>
          <input
            value={form.facebook_url}
            onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">YouTube URL</label>
          <input
            value={form.youtube_url}
            onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Copyright (English)</label>
          <input
            value={form.copyright_en}
            onChange={(e) => setForm({ ...form, copyright_en: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1">Copyright (Bangla)</label>
          <input
            value={form.copyright_bn}
            onChange={(e) => setForm({ ...form, copyright_bn: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
      </div>
    </form>
  );
}

export function HeroSlidesManager({
  initialSlides,
  onNotify,
}: {
  initialSlides: HeroSlide[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [slides, setSlides] = useState<HeroSlide[]>(initialSlides);

  const addNew = () => {
    const draft: HeroSlide = {
      id: `new-${Date.now()}`,
      title_en: "New Campus Slide",
      title_bn: "নতুন ক্যাম্পাস স্লাইড",
      subtitle_en: "Excellence in Academics & Character",
      subtitle_bn: "শিক্ষা ও চরিত্র গঠনের উৎকর্ষতা",
      quote_en: "My Lord! Increase me in knowledge.",
      quote_bn: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
      image_url: "/images/hero/campus-main.jpg",
      cta_primary_label_en: "Explore More",
      cta_primary_label_bn: "আরও জানুন",
      cta_primary_href: "/about",
      cta_secondary_label_en: "Admission",
      cta_secondary_label_bn: "ভর্তি তথ্য",
      cta_secondary_href: "/admission",
      sort_order: slides.length + 1,
      is_active: true,
    };
    setSlides([...slides, draft]);
  };

  const updateSlide = (idx: number, patch: Partial<HeroSlide>) => {
    setSlides((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const saveSlide = async (slide: HeroSlide, idx: number) => {
    const isNew = slide.id.startsWith("new-") || slide.id.startsWith("slide-");
    const res = await saveTableRow(
      "hero_slides",
      slide as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updateSlide(idx, res.data as unknown as HeroSlide);
      onNotify("Hero slide saved.");
    } else {
      onNotify(res.error || "Could not save slide.", true);
    }
  };

  const removeSlide = async (slide: HeroSlide) => {
    if (!slide.id.startsWith("new-") && !slide.id.startsWith("slide-")) {
      const res = await deleteTableRow("hero_slides", slide.id);
      if (!res.ok) {
        onNotify(res.error || "Could not delete slide.", true);
        return;
      }
    }
    setSlides((prev) => prev.filter((s) => s.id !== slide.id));
    onNotify("Hero slide removed.");
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#123B70]">Hero Slider Slides ({slides.length})</h2>
        <button
          type="button"
          onClick={addNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B70] px-4 py-2 text-xs font-bold text-white hover:bg-[#2563EB]"
        >
          <Plus className="h-4 w-4" />
          Add Slide
        </button>
      </div>

      {slides.map((slide, idx) => (
        <div key={slide.id} className="rounded-2xl bg-white p-5 shadow-card border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <img
              src={slide.image_url}
              alt={slide.title_en}
              className="h-28 w-full sm:w-48 rounded-xl object-cover border border-slate-200"
            />
            <div className="flex-1 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={slide.title_en}
                  onChange={(e) => updateSlide(idx, { title_en: e.target.value })}
                  placeholder="Title (EN)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
                />
                <input
                  value={slide.title_bn}
                  onChange={(e) => updateSlide(idx, { title_bn: e.target.value })}
                  placeholder="Title (BN)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={slide.quote_en}
                  onChange={(e) => updateSlide(idx, { quote_en: e.target.value })}
                  placeholder="Quote (EN)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
                <input
                  value={slide.quote_bn}
                  onChange={(e) => updateSlide(idx, { quote_bn: e.target.value })}
                  placeholder="Quote (BN)"
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <FileUploader
                  bucket="college-media"
                  folder="hero"
                  accept="image/*"
                  label="Upload Slide Photo"
                  onUploaded={(url) => updateSlide(idx, { image_url: url })}
                />
                <button
                  type="button"
                  onClick={() => saveSlide(slide, idx)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-4 py-2 text-xs font-bold text-white"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => removeSlide(slide)}
                  className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-600 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PromoCardsManager({
  initialCards,
  onNotify,
}: {
  initialCards: PromoCard[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [cards, setCards] = useState<PromoCard[]>(initialCards);

  const updateCard = (idx: number, patch: Partial<PromoCard>) => {
    setCards((prev) => prev.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  };

  const saveCard = async (card: PromoCard, idx: number) => {
    const isNew = card.id.startsWith("card-");
    const res = await saveTableRow(
      "promo_cards",
      card as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updateCard(idx, res.data as unknown as PromoCard);
      onNotify(`Promo card "${card.title_en}" saved.`);
    } else {
      onNotify(res.error || "Could not save promo card.", true);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {cards.map((card, idx) => (
        <div key={card.id} className="rounded-2xl bg-white p-5 shadow-card border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: card.accent_color }}>
              {card.slug.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => saveCard(card, idx)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-3.5 py-1.5 text-xs font-bold text-white"
            >
              <Save className="h-3.5 w-3.5" />
              Save Card
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <input
              value={card.title_en}
              onChange={(e) => updateCard(idx, { title_en: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold"
              placeholder="Title (EN)"
            />
            <input
              value={card.title_bn}
              onChange={(e) => updateCard(idx, { title_bn: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              placeholder="Title (BN)"
            />
          </div>
          <textarea
            rows={2}
            value={card.description_en}
            onChange={(e) => updateCard(idx, { description_en: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
          <div className="flex items-center justify-between gap-3">
            <input
              value={card.href}
              onChange={(e) => updateCard(idx, { href: e.target.value })}
              className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              placeholder="Destination Link"
            />
            <FileUploader
              bucket="college-media"
              folder="cards"
              accept="image/*"
              label="Change Image"
              onUploaded={(url) => updateCard(idx, { image_url: url })}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
