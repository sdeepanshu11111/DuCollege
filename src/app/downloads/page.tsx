"use client";

import { useState, useMemo } from "react";
import { DOWNLOAD_CATEGORIES } from "@/lib/constants";
import { MOCK_DOWNLOADS } from "@/lib/mock-data";
import { formatDate, getFileIcon, cn } from "@/lib/utils";

export default function DownloadsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    if (activeCategory === "all") return MOCK_DOWNLOADS;
    return MOCK_DOWNLOADS.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 45V80H0V40Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4 animate-slide-up">
            📥 Downloads
          </h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Download forms, prospectus, timetables, and other important documents
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {DOWNLOAD_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            {filtered.length} file{filtered.length !== 1 ? "s" : ""} available
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
            {filtered.map((item) => (
              <div key={item.id} className="glass-card group rounded-2xl p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {getFileIcon(item.fileType)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground text-sm mb-1 line-clamp-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <span>{item.fileSize}</span>
                    <span>•</span>
                    <span>{formatDate(item.uploadDate)}</span>
                  </div>
                  <a
                    href={item.fileUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
