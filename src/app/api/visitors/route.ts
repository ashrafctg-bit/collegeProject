import { NextResponse } from "next/server";
import { defaultHomeData } from "@/data/default-content";
import {
  createServerSupabaseClient,
  isServerSupabaseConfigured,
} from "@/lib/supabase/server";

let fallbackVisitors = { ...defaultHomeData.visitors };

export async function GET() {
  if (isServerSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { data } = await supabase
          .from("visitor_stats")
          .select("total_count, monthly_count, today_count")
          .limit(1)
          .maybeSingle();
        if (data) return NextResponse.json(data);
      }
    } catch {
      // Fallback below
    }
  }
  return NextResponse.json(fallbackVisitors);
}

export async function POST() {
  if (isServerSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase.rpc("increment_visitor_count");
        if (!error && data && Array.isArray(data) && data[0]) {
          return NextResponse.json(data[0]);
        }
      }
    } catch {
      // Fallback below
    }
  }

  fallbackVisitors = {
    total_count: fallbackVisitors.total_count + 1,
    monthly_count: fallbackVisitors.monthly_count + 1,
    today_count: fallbackVisitors.today_count + 1,
  };
  return NextResponse.json(fallbackVisitors);
}
