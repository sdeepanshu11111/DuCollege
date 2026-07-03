"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { QUICK_ACCESS_ITEMS, STATS, SITE_CONFIG } from "@/lib/constants";
import { MOCK_NOTICES } from "@/lib/mock-data";
import { formatDate, getCategoryColor, cn } from "@/lib/utils";

/* ─── Animated Counter ────────────────────────────────────────── */
function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

/* ─── Hero Section ────────────────────────────────────────────── */
function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ backgroundImage: "var(--gradient-hero)" }}
      />

      {/* Interactive Cursor Spotlight Glow */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none opacity-40 blur-[100px] bg-gradient-to-r from-amber-400 to-blue-500 transition-transform duration-75 mix-blend-screen hidden md:block"
        style={{
          transform: `translate3d(${mousePos.x - 200}px, ${mousePos.y - 200}px, 0)`,
        }}
      />

      {/* Floating decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#0066cc]/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#ffd700]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#003366]/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-white/90 text-xs font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[#ffd700] animate-pulse-glow" />
            {SITE_CONFIG.tagline}
          </div>

          {/* Heading */}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 animate-slide-up text-balance">
            Your One-Stop
            <br />
            <span className="bg-gradient-to-r from-[#ffd700] to-[#ffb700] bg-clip-text text-transparent">
              Student Portal
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-white/85 mb-10 animate-slide-up leading-relaxed" style={{ animationDelay: "0.1s" }}>
            Access notices, courses, academic updates, forms, and everything you
            need — all in one place. Built by students, for students.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link
              href="/notices"
              id="hero-cta-notices"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#ffb700] text-[#1a1a2e] font-semibold text-sm shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 hover:scale-105 transition-all duration-200"
            >
              📢 Latest Notices
            </Link>
            <Link
              href="/courses"
              id="hero-cta-courses"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:text-[#1a1a2e] font-semibold text-sm backdrop-blur-sm hover:bg-white hover:scale-105 transition-all duration-200"
            >
              📚 Explore Courses
            </Link>
            <Link
              href="/admissions"
              id="hero-cta-admissions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:text-[#1a1a2e] font-semibold text-sm backdrop-blur-sm hover:bg-white hover:scale-105 transition-all duration-200"
            >
              🎓 Admissions
            </Link>
            <Link
              href="/contact"
              id="hero-cta-contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:text-[#1a1a2e] font-semibold text-sm backdrop-blur-sm hover:bg-white hover:scale-105 transition-all duration-200"
            >
              💬 Help Desk
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" className="w-full h-auto">
          <path
            d="M0 50C360 100 720 0 1080 50C1260 75 1380 62.5 1440 56.25V100H0V50Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
}

/* ─── Quick Access Grid ───────────────────────────────────────── */
function QuickAccessGrid() {
  return (
    <section id="quick-access" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Quick Access
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need, just one click away
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 stagger-children">
          {QUICK_ACCESS_ITEMS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              id={`qa-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="glass-card group relative rounded-2xl p-6 text-center"
            >
              {/* Gradient background on hover */}
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                  item.gradient
                )}
              />
              <div className="relative z-10">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-heading font-semibold text-sm sm:text-base text-card-foreground group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 group-hover:text-white/80 transition-colors duration-300 hidden sm:block">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Latest Updates ──────────────────────────────────────────── */
function LatestUpdates() {
  const latestNotices = MOCK_NOTICES.slice(0, 4);

  return (
    <section id="latest-updates" className="py-20 sm:py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Latest Updates
            </h2>
            <p className="text-muted-foreground">
              Stay informed with the most recent announcements
            </p>
          </div>
          <Link
            href="/notices"
            id="view-all-notices"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:shadow-lg transition-all duration-200"
          >
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
          {latestNotices.map((notice) => (
            <Link
              key={notice.id}
              href={`/notices/${notice.id}`}
              id={`notice-${notice.id}`}
              className="glass-card group rounded-2xl p-6 flex gap-4"
            >
              {/* Category indicator */}
              <div className="flex-shrink-0 mt-1">
                <div
                  className={cn(
                    "w-3 h-3 rounded-full",
                    notice.category === "admissions" && "bg-green-500",
                    notice.category === "examinations" && "bg-red-500",
                    notice.category === "academic" && "bg-blue-500",
                    notice.category === "events" && "bg-pink-500",
                    notice.category === "scholarships" && "bg-amber-500",
                    notice.category === "placements" && "bg-purple-500",
                    notice.category === "circulars" && "bg-teal-500"
                  )}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={cn(
                      "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full",
                      getCategoryColor(notice.category)
                    )}
                  >
                    {notice.category}
                  </span>
                  {notice.isImportant && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300">
                      Important
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-semibold text-card-foreground group-hover:text-primary transition-colors duration-200 mb-1 line-clamp-2">
                  {notice.title}
                </h3>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {notice.summary}
                </p>

                <time className="text-xs text-muted-foreground">
                  {formatDate(notice.date)}
                </time>
              </div>

              {/* Arrow */}
              <div className="flex-shrink-0 self-center opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Stats Section ───────────────────────────────────────────── */
function StatsSection() {
  return (
    <section id="stats" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#003366] to-[#001d3d]" />
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,215,0,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Our Impact
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Numbers that reflect our commitment to students
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="font-heading text-3xl sm:text-4xl font-bold text-white mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Search CTA Section ──────────────────────────────────────── */
function SearchCTA() {
  const [query, setQuery] = useState("");

  return (
    <section id="search-cta" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Looking for something?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Search across notices, courses, faculty, departments, forms, and events
        </p>

        <div className="relative max-w-xl mx-auto">
          <div className="glass-card rounded-2xl p-2 flex items-center gap-2">
            <div className="pl-4 text-muted-foreground">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="search"
              id="home-search"
              placeholder="Search courses, notices, faculty..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-sm py-2.5"
            />
            <button
              id="home-search-btn"
              className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:shadow-lg transition-all duration-200"
            >
              Search
            </button>
          </div>

          {/* Quick suggestions */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {["B.Com Admission", "Exam Datesheet", "Timetable", "Scholarship"].map(
              (tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                >
                  {tag}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ───────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickAccessGrid />
      <LatestUpdates />
      <StatsSection />
      <SearchCTA />
    </>
  );
}
