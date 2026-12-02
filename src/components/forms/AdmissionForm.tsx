"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AdmissionForm() {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    student_name: "",
    guardian_name: "",
    phone: "",
    email: "",
    program_group: "Science",
    medium: "English Version",
    ssc_gpa: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to submit application.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while submitting form.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 mb-3" />
        <h3 className="text-xl font-extrabold text-emerald-900">
          {lang === "bn" ? "আবেদন সফলভাবে জমা হয়েছে!" : "Application Inquiry Received!"}
        </h3>
        <p className="mt-2 text-sm text-emerald-800 max-w-md mx-auto">
          {lang === "bn"
            ? "ধন্যবাদ! আমাদের ভর্তি অফিস শীঘ্রই আপনার সাথে যোগাযোগ করবে।"
            : "Thank you for applying to Evergreen International College. Our Admissions Office will contact you shortly."}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              student_name: "",
              guardian_name: "",
              phone: "",
              email: "",
              program_group: "Science",
              medium: "English Version",
              ssc_gpa: "",
              message: "",
            });
          }}
          className="mt-5 rounded-full bg-emerald-700 px-6 py-2 text-xs font-bold text-white hover:bg-emerald-800"
        >
          {lang === "bn" ? "নতুন আবেদন করুন" : "Submit Another Application"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1.5">
            {lang === "bn" ? "শিক্ষার্থীর পূর্ণ নাম *" : "Student Full Name *"}
          </label>
          <input
            required
            value={form.student_name}
            onChange={(e) => setForm({ ...form, student_name: e.target.value })}
            placeholder="e.g., Tanvir Ahmed"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-[#7650D8] focus:ring-2 focus:ring-[#7650D8]/20"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1.5">
            {lang === "bn" ? "অভিভাবকের নাম *" : "Guardian Name *"}
          </label>
          <input
            required
            value={form.guardian_name}
            onChange={(e) => setForm({ ...form, guardian_name: e.target.value })}
            placeholder="e.g., Md. Rafiqul Islam"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-[#7650D8] focus:ring-2 focus:ring-[#7650D8]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1.5">
            {lang === "bn" ? "মোবাইল নম্বর *" : "Contact Phone *"}
          </label>
          <input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+880 1XXX-XXXXXX"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-[#7650D8] focus:ring-2 focus:ring-[#7650D8]/20"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1.5">
            {lang === "bn" ? "ইমেইল (ঐচ্ছিক)" : "Email Address"}
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="student@example.com"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-[#7650D8] focus:ring-2 focus:ring-[#7650D8]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1.5">
            {lang === "bn" ? "বিভাগ / শাখা *" : "Program Group *"}
          </label>
          <select
            value={form.program_group}
            onChange={(e) => setForm({ ...form, program_group: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#7650D8]"
          >
            <option value="Science">Science</option>
            <option value="Business Studies">Business Studies</option>
            <option value="Humanities">Humanities</option>
            <option value="International Track">International Track</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1.5">
            {lang === "bn" ? "মাধ্যম *" : "Medium *"}
          </label>
          <select
            value={form.medium}
            onChange={(e) => setForm({ ...form, medium: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#7650D8]"
          >
            <option value="English Version">English Version</option>
            <option value="Bangla Version">Bangla Version</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#123B70] mb-1.5">
            {lang === "bn" ? "এসএসসি জিপিএ" : "SSC GPA"}
          </label>
          <input
            value={form.ssc_gpa}
            onChange={(e) => setForm({ ...form, ssc_gpa: e.target.value })}
            placeholder="e.g., 5.00"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-[#7650D8]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#123B70] mb-1.5">
          {lang === "bn" ? "অতিরিক্ত তথ্য / বার্তা" : "Additional Notes / Message"}
        </label>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Previous school name, scholarship inquiry, or questions..."
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-[#7650D8]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7650D8] to-[#4778D8] px-6 py-3.5 text-sm font-bold text-white shadow-glow-purple hover:brightness-110 disabled:opacity-60 transition-all"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        <span>{lang === "bn" ? "আবেদন জমা দিন" : "Submit Admission Inquiry"}</span>
      </button>
    </form>
  );
}
