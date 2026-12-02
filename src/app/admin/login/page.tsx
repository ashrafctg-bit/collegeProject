"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const supabase = createClient();
    if (!supabase) {
      setError(
        "Supabase environment variables are not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    setLoading(true);
    try {
      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) {
          setError(signInError.message);
        } else {
          router.push("/admin");
          router.refresh();
        }
      } else {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) {
          setError(signUpError.message);
        } else {
          setInfo(
            "Admin account created! Note: The first registered user automatically receives 'admin' role in public.profiles. Check your email if confirmation is enabled, or sign in now."
          );
          setMode("signin");
        }
      }
    } catch {
      setError("Authentication request failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B264A] via-[#123B70] to-[#2B1858] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-7 sm:p-9 shadow-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#7650D8] mb-5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to College Website
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <img
            src="/images/eic-logo.jpg"
            alt="EIC Logo"
            className="h-12 w-12 rounded-full border-2 border-[#D9A441] object-contain p-0.5"
          />
          <div>
            <h1 className="text-xl font-extrabold text-[#123B70]">
              EIC Admin Portal
            </h1>
            <p className="text-xs text-slate-500">
              Evergreen International College CMS
            </p>
          </div>
        </div>

        {!configured && (
          <div className="mb-5 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
              <span>Supabase Setup Required for Live Auth</span>
            </div>
            <p className="leading-relaxed">
              Configure <code className="font-mono bg-amber-100 px-1 rounded">.env.local</code> with your Supabase URL &amp; Anon Key and run <code className="font-mono bg-amber-100 px-1 rounded">supabase/schema.sql</code> to enable live authentication and database persistence.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 font-bold text-[#7650D8] hover:underline"
            >
              Preview Admin Dashboard UI →
            </Link>
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800">
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#123B70] mb-1.5">
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@evergreen.edu.bd"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#7650D8] focus:ring-2 focus:ring-[#7650D8]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#123B70] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#7650D8] focus:ring-2 focus:ring-[#7650D8]/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7650D8] to-[#4778D8] py-3 text-sm font-bold text-white shadow-glow-purple hover:brightness-110 disabled:opacity-60 transition-all"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShieldCheck className="h-4 w-4" />
            )}
            <span>
              {mode === "signin" ? "Sign In to Admin Dashboard" : "Register Admin Account"}
            </span>
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-500">
          {mode === "signin" ? (
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="font-semibold text-[#7650D8] hover:underline"
            >
              First-time setup? Register initial admin account
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMode("signin")}
              className="font-semibold text-[#7650D8] hover:underline"
            >
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
