import { createClient } from "@/lib/supabase/client";

export interface AdmissionInquiry {
  id: string;
  student_name: string;
  guardian_name: string;
  phone: string;
  email: string;
  program_group: string;
  medium: string;
  ssc_gpa: string;
  message: string;
  status: "pending" | "reviewed" | "accepted";
  created_at: string;
}

export async function saveTableRow(
  table: string,
  row: Record<string, unknown>,
  isNew: boolean
): Promise<{ ok: boolean; error?: string; data?: Record<string, unknown> }> {
  const supabase = createClient();
  if (!supabase) {
    return {
      ok: false,
      error:
        "Preview Mode: Connect Supabase (.env.local) and run supabase/schema.sql to persist changes.",
    };
  }

  if (isNew) {
    const payload = { ...row };
    delete payload.id;
    const { data, error } = await supabase
      .from(table)
      .insert(payload)
      .select("*")
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, data: data as Record<string, unknown> };
  }

  const { data, error } = await supabase
    .from(table)
    .upsert(row)
    .select("*")
    .single();
  if (error) return { ok: false, error: error.message };
  return { ok: true, data: data as Record<string, unknown> };
}

export async function deleteTableRow(
  table: string,
  id: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = createClient();
  if (!supabase) {
    return {
      ok: false,
      error: "Preview Mode: Connect Supabase (.env.local) to delete database rows.",
    };
  }
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
