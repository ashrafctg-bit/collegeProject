"use client";

import React, { useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface FileUploaderProps {
  bucket: "college-media" | "notices-pdfs";
  folder: string;
  accept: string;
  label: string;
  onUploaded: (publicUrl: string, filename: string) => void;
}

export default function FileUploader({
  bucket,
  folder,
  accept,
  label,
  onUploaded,
}: FileUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const supabase = createClient();
    if (!supabase) {
      setError("Connect Supabase (.env.local) to upload files to Storage.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath = `${folder}/${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        setError(uploadError.message);
        return;
      }

      const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
      onUploaded(data.publicUrl, file.name);
    } catch {
      setError("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1">
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#7650D8]/40 bg-[#F5F1FF] px-3.5 py-2 text-xs font-semibold text-[#7650D8] hover:bg-[#7650D8] hover:text-white transition-colors">
        {uploading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Upload className="h-3.5 w-3.5" />
        )}
        <span>{uploading ? "Uploading..." : label}</span>
        <input
          type="file"
          accept={accept}
          disabled={uploading}
          onChange={handleFile}
          className="hidden"
        />
      </label>
      {error && <p className="text-[11px] text-rose-600">{error}</p>}
    </div>
  );
}
