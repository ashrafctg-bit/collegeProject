import Link from "next/link";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";
import type { AdmissionInquiry } from "@/components/admin/AdminHelpers";
import { getHomeData } from "@/lib/cms";
import {
  createServerSupabaseClient,
  isServerSupabaseConfigured,
} from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const data = await getHomeData();

  if (!isServerSupabaseConfigured()) {
    return (
      <AdminDashboard
        data={data}
        inquiries={[]}
        userEmail={null}
        userRole="preview"
      />
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect("/admin/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  const role = profile?.role || "viewer";

  if (role !== "admin" && role !== "editor") {
    return (
      <div className="min-h-screen bg-[#F4F6FB] flex items-center justify-center p-6">
        <div className="max-w-md rounded-3xl bg-white p-8 shadow-xl text-center space-y-4">
          <h1 className="text-xl font-extrabold text-[#123B70]">
            Administrator Authorization Required
          </h1>
          <p className="text-sm text-slate-600">
            Signed in as <strong>{user.email}</strong> (role: <code>{role}</code>). Ask a project administrator to upgrade your role in <code className="font-mono">public.profiles</code> to <code className="font-mono">admin</code> or <code className="font-mono">editor</code>.
          </p>
          <Link
            href="/"
            className="inline-block rounded-xl bg-[#123B70] px-6 py-2.5 text-sm font-bold text-white"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const { data: inquiries } = await supabase
    .from("admission_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <AdminDashboard
      data={data}
      inquiries={(inquiries as AdmissionInquiry[] | null) || []}
      userEmail={user.email ?? null}
      userRole={role}
    />
  );
}
