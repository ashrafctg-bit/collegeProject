"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Award,
  BellRing,
  Camera,
  CheckCircle2,
  ExternalLink,
  Film,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Newspaper,
  Settings,
  Trophy,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { AdmissionInquiry } from "@/components/admin/AdminHelpers";
import {
  HeroSlidesManager,
  PromoCardsManager,
  SettingsManager,
} from "@/components/admin/SettingsAndSlidesPanel";
import {
  NoticesManager,
  PersonalitiesManager,
} from "@/components/admin/PeopleAndNoticesPanel";
import {
  AchievementsManager,
  NewsManager,
  PhotoGalleryManager,
  VideoGalleryManager,
} from "@/components/admin/MediaAndNewsPanel";
import type { CollegeHomeData } from "@/types/cms";

type TabId =
  | "overview"
  | "settings"
  | "hero"
  | "cards"
  | "personalities"
  | "notices"
  | "news"
  | "achievements"
  | "photos"
  | "videos";

interface AdminDashboardProps {
  data: CollegeHomeData;
  inquiries: AdmissionInquiry[];
  userEmail: string | null;
  userRole: string;
}

export default function AdminDashboard({
  data,
  inquiries,
  userEmail,
  userRole,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);

  const notify = (msg: string, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 4500);
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const navTabs: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview & Inquiries", icon: LayoutDashboard },
    { id: "settings", label: "College & Footer Settings", icon: Settings },
    { id: "hero", label: "Hero Slider", icon: ImageIcon },
    { id: "cards", label: "Promo Cards", icon: LayoutGrid },
    { id: "personalities", label: "Personalities", icon: Users },
    { id: "notices", label: "Notice Board & PDFs", icon: BellRing },
    { id: "news", label: "News & Announcements", icon: Newspaper },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "photos", label: "Photo Gallery", icon: Camera },
    { id: "videos", label: "Video Gallery", icon: Film },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FB] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-[#0B264A] text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 p-5 border-b border-white/10">
            <img
              src={data.settings.logo_url || "/images/eic-logo.jpg"}
              alt="EIC Logo"
              className="h-11 w-11 rounded-full bg-white object-contain p-0.5 border border-[#D9A441]"
            />
            <div>
              <h1 className="text-sm font-extrabold leading-tight">EIC Admin CMS</h1>
              <p className="text-[11px] text-[#F3D37A]">
                {userEmail ? `${userEmail} (${userRole})` : "Preview Mode"}
              </p>
            </div>
          </div>

          <nav className="p-3 space-y-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "bg-gradient-to-r from-[#7650D8] to-[#4778D8] text-white shadow-md"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </Link>
          {userEmail && (
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/20 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-600 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl">
        {!data.isSupabaseConnected && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Supabase Not Connected Yet (Preview Mode)</p>
              <p className="mt-0.5 text-amber-800">
                Add <code className="font-mono bg-amber-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and <code className="font-mono bg-amber-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code className="font-mono bg-amber-100 px-1 rounded">.env.local</code> and execute <code className="font-mono bg-amber-100 px-1 rounded">supabase/schema.sql</code> to save edits and upload files permanently.
              </p>
            </div>
          </div>
        )}

        {toast && (
          <div
            className={`mb-5 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold shadow-md ${
              toast.isError
                ? "bg-rose-50 border border-rose-200 text-rose-700"
                : "bg-emerald-50 border border-emerald-200 text-emerald-800"
            }`}
          >
            {toast.isError ? (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>{toast.msg}</span>
          </div>
        )}

        {activeTab === "overview" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#123B70]">
                Dashboard Overview
              </h2>
              <p className="text-sm text-slate-500">
                Manage Evergreen International College public pages, media, notices & admissions.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white p-5 shadow-card border border-slate-200">
                <BellRing className="h-5 w-5 text-emerald-600 mb-2" />
                <span className="block text-2xl font-extrabold text-[#123B70]">
                  {data.notices.length}
                </span>
                <span className="text-xs text-slate-500">Published Notices</span>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-card border border-slate-200">
                <Newspaper className="h-5 w-5 text-[#7650D8] mb-2" />
                <span className="block text-2xl font-extrabold text-[#123B70]">
                  {data.news.length}
                </span>
                <span className="text-xs text-slate-500">News Articles</span>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-card border border-slate-200">
                <Award className="h-5 w-5 text-[#D9A441] mb-2" />
                <span className="block text-2xl font-extrabold text-[#123B70]">
                  {data.achievements.length}
                </span>
                <span className="text-xs text-slate-500">Achievements</span>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-card border border-slate-200">
                <Users className="h-5 w-5 text-[#2563EB] mb-2" />
                <span className="block text-2xl font-extrabold text-[#123B70]">
                  {data.visitors.total_count.toLocaleString()}
                </span>
                <span className="text-xs text-slate-500">Total Visitors</span>
              </div>
            </div>

            {/* Admission Inquiries Table */}
            <div className="rounded-2xl bg-white p-6 shadow-card border border-slate-200">
              <h3 className="text-base font-extrabold text-[#123B70] mb-4">
                Recent Admission Inquiries ({inquiries.length})
              </h3>
              {inquiries.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No admission inquiries submitted yet. Applications submitted via the Admission page appear here.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-slate-200 text-slate-500">
                      <tr>
                        <th className="py-2 pr-4">Student</th>
                        <th className="py-2 pr-4">Guardian & Phone</th>
                        <th className="py-2 pr-4">Program</th>
                        <th className="py-2 pr-4">GPA</th>
                        <th className="py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {inquiries.map((inq) => (
                        <tr key={inq.id}>
                          <td className="py-3 pr-4 font-semibold text-[#123B70]">
                            {inq.student_name}
                          </td>
                          <td className="py-3 pr-4 text-slate-600">
                            {inq.guardian_name} • {inq.phone}
                          </td>
                          <td className="py-3 pr-4 text-slate-600">
                            {inq.program_group} ({inq.medium})
                          </td>
                          <td className="py-3 pr-4">{inq.ssc_gpa || "—"}</td>
                          <td className="py-3">
                            <span className="rounded-full bg-[#F5F1FF] px-2.5 py-0.5 text-[11px] font-bold text-[#7650D8]">
                              {inq.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <SettingsManager initialSettings={data.settings} onNotify={notify} />
        )}
        {activeTab === "hero" && (
          <HeroSlidesManager initialSlides={data.heroSlides} onNotify={notify} />
        )}
        {activeTab === "cards" && (
          <PromoCardsManager initialCards={data.promoCards} onNotify={notify} />
        )}
        {activeTab === "personalities" && (
          <PersonalitiesManager
            initialPersonalities={data.personalities}
            onNotify={notify}
          />
        )}
        {activeTab === "notices" && (
          <NoticesManager initialNotices={data.notices} onNotify={notify} />
        )}
        {activeTab === "news" && (
          <NewsManager initialNews={data.news} onNotify={notify} />
        )}
        {activeTab === "achievements" && (
          <AchievementsManager
            initialAchievements={data.achievements}
            onNotify={notify}
          />
        )}
        {activeTab === "photos" && (
          <PhotoGalleryManager initialPhotos={data.photos} onNotify={notify} />
        )}
        {activeTab === "videos" && (
          <VideoGalleryManager initialVideos={data.videos} onNotify={notify} />
        )}
      </main>
    </div>
  );
}
