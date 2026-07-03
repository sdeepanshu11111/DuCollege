"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { NOTICE_CATEGORIES } from "@/lib/constants";
import { MOCK_NOTICES } from "@/lib/mock-data";
import { formatDate, getCategoryColor, cn } from "@/lib/utils";

export default function NoticesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return MOCK_NOTICES.filter((n) => {
      const matchCat = activeCategory === "all" || n.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.tags.some((t) => t.includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 45V80H0V40Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4 animate-slide-up">
            📢 Notices & Announcements
          </h1>
          <p className="text-white/70 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Stay up-to-date with the latest college notices, circulars, and important updates
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search + Filters */}
          <div className="mb-10 space-y-4">
            {/* Search */}
            <div className="relative max-w-md">
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="notices-search"
                type="search"
                placeholder="Search notices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {NOTICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  id={`filter-${cat.value}`}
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
          </div>

          {/* Results count */}
          <p className="text-sm text-muted-foreground mb-6">
            Showing {filtered.length} notice{filtered.length !== 1 ? "s" : ""}
          </p>

          {/* Notices Grid */}
          {filtered.length > 0 ? (
            <div className="grid gap-4 stagger-children">
              {filtered.map((notice) => (
                <Link
                  key={notice.id}
                  href={`/notices/${notice.id}`}
                  id={`notice-card-${notice.id}`}
                  className="glass-card group rounded-2xl p-6 flex flex-col sm:flex-row gap-4"
                >
                  {/* Left: Category dot + date */}
                  <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 sm:w-24 flex-shrink-0">
                    <div className={cn(
                      "w-3 h-3 rounded-full flex-shrink-0",
                      notice.category === "admissions" && "bg-green-500",
                      notice.category === "examinations" && "bg-red-500",
                      notice.category === "academic" && "bg-blue-500",
                      notice.category === "events" && "bg-pink-500",
                      notice.category === "scholarships" && "bg-amber-500",
                      notice.category === "placements" && "bg-purple-500",
                      notice.category === "circulars" && "bg-teal-500"
                    )} />
                    <time className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatDate(notice.date)}
                    </time>
                  </div>

                  {/* Center: Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={cn(
                        "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full",
                        getCategoryColor(notice.category)
                      )}>
                        {notice.category}
                      </span>
                      {notice.isImportant && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300">
                          ⚡ Important
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors duration-200 mb-1">
                      {notice.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {notice.summary}
                    </p>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex sm:flex-col items-center gap-3 flex-shrink-0">
                    {notice.pdfUrl && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        📄 PDF
                      </span>
                    )}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-heading font-semibold text-foreground mb-2">No notices found</h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
