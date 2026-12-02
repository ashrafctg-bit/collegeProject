"use client";

import React, { useState } from "react";
import { FileText, Plus, Save, Trash2, User } from "lucide-react";
import FileUploader from "@/components/admin/FileUploader";
import { deleteTableRow, saveTableRow } from "@/components/admin/AdminHelpers";
import type { NoticeCategory, NoticeItem, Personality } from "@/types/cms";

export function PersonalitiesManager({
  initialPersonalities,
  onNotify,
}: {
  initialPersonalities: Personality[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [people, setPeople] = useState<Personality[]>(initialPersonalities);

  const updatePerson = (idx: number, patch: Partial<Personality>) => {
    setPeople((prev) => prev.map((p, i) => (i === idx ? { ...p, ...patch } : p)));
  };

  const savePerson = async (person: Personality, idx: number) => {
    const isNew = person.id.startsWith("pers-");
    const res = await saveTableRow(
      "personalities",
      person as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updatePerson(idx, res.data as unknown as Personality);
      onNotify(`${person.designation_en} profile saved.`);
    } else {
      onNotify(res.error || "Could not save profile.", true);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {people.map((person, idx) => (
        <div key={person.id} className="rounded-2xl bg-white p-5 shadow-card border border-slate-200 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-[#D9A441] bg-[#123B70] flex items-center justify-center">
                {person.photo_url ? (
                  <img src={person.photo_url} alt={person.name_en} className="h-full w-full object-cover" />
                ) : (
                  <User className="h-6 w-6 text-[#F3D37A]" />
                )}
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#123B70]">{person.designation_en}</h3>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={person.is_placeholder}
                    onChange={(e) => updatePerson(idx, { is_placeholder: e.target.checked })}
                  />
                  Mark as Placeholder
                </label>
              </div>
            </div>

            <button
              type="button"
              onClick={() => savePerson(person, idx)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-3.5 py-2 text-xs font-bold text-white"
            >
              <Save className="h-3.5 w-3.5" />
              Save
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              value={person.name_en}
              onChange={(e) => updatePerson(idx, { name_en: e.target.value })}
              placeholder="Name (EN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
            />
            <input
              value={person.name_bn}
              onChange={(e) => updatePerson(idx, { name_bn: e.target.value })}
              placeholder="Name (BN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              value={person.designation_en}
              onChange={(e) => updatePerson(idx, { designation_en: e.target.value })}
              placeholder="Designation (EN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              value={person.designation_bn}
              onChange={(e) => updatePerson(idx, { designation_bn: e.target.value })}
              placeholder="Designation (BN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>

          <textarea
            rows={2}
            value={person.bio_en}
            onChange={(e) => updatePerson(idx, { bio_en: e.target.value })}
            placeholder="Short Introduction (EN)"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <FileUploader
              bucket="college-media"
              folder="personalities"
              accept="image/*"
              label="Upload Portrait"
              onUploaded={(url) => updatePerson(idx, { photo_url: url, is_placeholder: false })}
            />
            {person.photo_url && (
              <button
                type="button"
                onClick={() => updatePerson(idx, { photo_url: null, is_placeholder: true })}
                className="text-xs font-semibold text-rose-600 hover:underline"
              >
                Reset to Placeholder
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function NoticesManager({
  initialNotices,
  onNotify,
}: {
  initialNotices: NoticeItem[];
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [notices, setNotices] = useState<NoticeItem[]>(initialNotices);

  const addNotice = () => {
    const draft: NoticeItem = {
      id: `new-${Date.now()}`,
      title_en: "New Official College Notice",
      title_bn: "নতুন দাপ্তরিক বিজ্ঞপ্তি",
      summary_en: "Summary of the notice...",
      summary_bn: "বিজ্ঞপ্তির সারসংক্ষেপ...",
      content_en: "Full official details...",
      content_bn: "বিস্তারিত বিজ্ঞপ্তি...",
      category: "Academic",
      published_at: new Date().toISOString().slice(0, 10),
      is_important: true,
      pdf_url: null,
      pdf_filename: null,
      is_published: true,
    };
    setNotices([draft, ...notices]);
  };

  const updateNotice = (idx: number, patch: Partial<NoticeItem>) => {
    setNotices((prev) => prev.map((n, i) => (i === idx ? { ...n, ...patch } : n)));
  };

  const saveNotice = async (notice: NoticeItem, idx: number) => {
    const isNew = notice.id.startsWith("new-") || notice.id.startsWith("notice-");
    const res = await saveTableRow(
      "notices",
      notice as unknown as Record<string, unknown>,
      isNew
    );
    if (res.ok && res.data) {
      updateNotice(idx, res.data as unknown as NoticeItem);
      onNotify("Notice published and saved.");
    } else {
      onNotify(res.error || "Could not save notice.", true);
    }
  };

  const removeNotice = async (notice: NoticeItem) => {
    if (!notice.id.startsWith("new-") && !notice.id.startsWith("notice-")) {
      const res = await deleteTableRow("notices", notice.id);
      if (!res.ok) {
        onNotify(res.error || "Failed to delete notice.", true);
        return;
      }
    }
    setNotices((prev) => prev.filter((n) => n.id !== notice.id));
    onNotify("Notice deleted.");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#123B70]">
          Notice Board & PDF Attachments ({notices.length})
        </h2>
        <button
          type="button"
          onClick={addNotice}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          Publish Notice
        </button>
      </div>

      {notices.map((notice, idx) => (
        <div key={notice.id} className="rounded-2xl bg-white p-5 shadow-card border border-slate-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={notice.title_en}
              onChange={(e) => updateNotice(idx, { title_en: e.target.value })}
              placeholder="Notice Title (EN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
            />
            <input
              value={notice.title_bn}
              onChange={(e) => updateNotice(idx, { title_bn: e.target.value })}
              placeholder="Notice Title (BN)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={notice.category}
              onChange={(e) => updateNotice(idx, { category: e.target.value as NoticeCategory })}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
            >
              <option value="Academic">Academic</option>
              <option value="Admission">Admission</option>
              <option value="Examination">Examination</option>
              <option value="Administration">Administration</option>
              <option value="Events">Events</option>
            </select>

            <input
              type="date"
              value={notice.published_at}
              onChange={(e) => updateNotice(idx, { published_at: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />

            <label className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-rose-600 cursor-pointer">
              <input
                type="checkbox"
                checked={notice.is_important}
                onChange={(e) => updateNotice(idx, { is_important: e.target.checked })}
              />
              Mark as IMPORTANT
            </label>
          </div>

          <textarea
            rows={2}
            value={notice.content_en}
            onChange={(e) => updateNotice(idx, { content_en: e.target.value })}
            placeholder="Full Notice Content (EN)"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <FileUploader
                bucket="notices-pdfs"
                folder="circulars"
                accept="application/pdf"
                label="Upload PDF Attachment"
                onUploaded={(url, filename) =>
                  updateNotice(idx, { pdf_url: url, pdf_filename: filename })
                }
              />
              {notice.pdf_filename && (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                  <FileText className="h-3.5 w-3.5" />
                  {notice.pdf_filename}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => saveNotice(notice, idx)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#7650D8] px-4 py-2 text-xs font-bold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                Save
              </button>
              <button
                type="button"
                onClick={() => removeNotice(notice)}
                className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-600 hover:text-white"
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
