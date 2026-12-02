import { NextResponse } from "next/server";
import {
  createServerSupabaseClient,
  isServerSupabaseConfigured,
} from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      student_name,
      guardian_name,
      phone,
      email = "",
      program_group,
      medium = "English Version",
      ssc_gpa = "",
      message = "",
    } = body;

    if (!student_name || !guardian_name || !phone || !program_group) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (isServerSupabaseConfigured()) {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { error } = await supabase.from("admission_inquiries").insert({
          student_name,
          guardian_name,
          phone,
          email,
          program_group,
          medium,
          ssc_gpa,
          message,
        });
        if (error) {
          return NextResponse.json({ error: error.message }, { status: 500 });
        }
        return NextResponse.json({ ok: true, persisted: true });
      }
    }

    return NextResponse.json({ ok: true, persisted: false });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
