import React from "react";
import Link from "next/link";
import { writingData } from "@/data/writing";
import { ArrowLeft, Clock } from "lucide-react";

export const metadata = {
  title: "Technical Writing | Dharshan G",
  description: "Engineering journal and technical articles on RAG, agentic AI, and LLM evaluation.",
};

export default function WritingPage() {
  return (
    <main className="flex-1 pt-28 pb-28 bg-[#060913] text-[#F5F0E6] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-12">
        <div className="pt-4 pb-10 border-b border-[rgba(34,211,238,0.16)] space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#22D3EE] hover:text-[#F5F0E6] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO 3D LIVING BOOK</span>
          </Link>

          <h1 className="text-4xl sm:text-6xl font-heading font-black tracking-tightest text-[#F5F0E6]">
            Technical Writing.
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Technical essays dissecting production retrieval failure modes, cyclical multi-agent graph architecture,
            and quantitative LLM evaluation methodologies.
          </p>
        </div>

        <div className="space-y-6">
          {writingData.map((article, idx) => (
            <article key={article.slug} className="p-6 sm:p-8 rounded-xl glass-monolith space-y-3">
              <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8]">
                <span className="text-[#22D3EE] font-semibold">0{idx + 1}</span>
                <div className="flex items-center gap-4">
                  <span>{article.publishedDate}</span>
                  <span className="flex items-center gap-1 text-[#F59E0B]">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              <h2 className="font-heading font-black text-xl sm:text-2xl text-[#F5F0E6] tracking-tight">
                {article.title}
              </h2>

              <p className="font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl">
                {article.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2.5 py-1 rounded bg-[#060913]/85 border border-[rgba(34,211,238,0.2)] text-[#CBD5E1]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
