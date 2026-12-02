import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { getHomeData } from "@/lib/cms";
import { ArrowLeft, Calendar, Tag } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getHomeData();
  const article = data.news.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8FF]">
      <SiteHeader
        settings={data.settings}
        notices={data.notices}
        news={data.news}
        achievements={data.achievements}
      />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 py-12">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#7650D8] hover:underline mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All News
        </Link>

        <article className="overflow-hidden rounded-3xl bg-white shadow-card border border-purple-100">
          <div className="h-72 sm:h-96 w-full overflow-hidden bg-slate-100">
            <img
              src={article.image_url}
              alt={article.title_en}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 mb-4">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F1FF] px-3 py-1 text-[#7650D8]">
                <Tag className="h-3.5 w-3.5" />
                {article.category_en} / {article.category_bn}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {article.published_at}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#123B70] leading-snug">
              {article.title_en}
            </h1>
            <p className="mt-2 text-base font-medium text-[#7650D8]">
              {article.title_bn}
            </p>

            <div className="mt-6 space-y-4 text-slate-700 leading-relaxed whitespace-pre-line">
              <p>{article.content_en}</p>
              <hr className="border-slate-100" />
              <p className="text-slate-600">{article.content_bn}</p>
            </div>
          </div>
        </article>
      </main>

      <SiteFooter settings={data.settings} initialVisitors={data.visitors} />
    </div>
  );
}
