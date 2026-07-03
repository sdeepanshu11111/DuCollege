import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Examinations",
  description: "PGDAV College (Evening) examination info — schedules, datesheets, admit cards, and exam-day guidelines.",
};

export default function ExaminationsPage() {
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
            📝 Examinations
          </h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Everything you need to know about examinations at PGDAV College
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Quick Links */}
          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            <a href="http://exam.du.ac.in" target="_blank" rel="noopener noreferrer" className="glass-card group rounded-2xl p-6 text-center">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📋</div>
              <h3 className="font-heading font-semibold text-foreground text-sm mb-1">Datesheet</h3>
              <p className="text-xs text-muted-foreground">Download exam schedules</p>
              <span className="text-xs text-primary mt-2 block font-medium">View →</span>
            </a>
            <a href="https://samarth.uod.ac.in" target="_blank" rel="noopener noreferrer" className="glass-card group rounded-2xl p-6 text-center">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🎫</div>
              <h3 className="font-heading font-semibold text-foreground text-sm mb-1">Admit Card</h3>
              <p className="text-xs text-muted-foreground">Download your admit card</p>
              <span className="text-xs text-primary mt-2 block font-medium">Download →</span>
            </a>
            <Link href="/results" className="glass-card group rounded-2xl p-6 text-center">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📊</div>
              <h3 className="font-heading font-semibold text-foreground text-sm mb-1">Results</h3>
              <p className="text-xs text-muted-foreground">Check your results</p>
              <span className="text-xs text-primary mt-2 block font-medium">Check →</span>
            </Link>
          </div>

          {/* Exam Schedule */}
          <div className="glass-card rounded-2xl p-6 mb-8">
            <h2 className="font-heading text-xl font-bold text-foreground mb-4">📅 Current Exam Schedule</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                <div>
                  <h3 className="text-sm font-medium text-foreground">End Semester Examinations – July 2026</h3>
                  <p className="text-xs text-muted-foreground">15th July – 30th July 2026</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 text-[10px] font-semibold">Upcoming</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                <div>
                  <h3 className="text-sm font-medium text-foreground">Mid-Semester Examinations – September 2026</h3>
                  <p className="text-xs text-muted-foreground">15th September – 25th September 2026</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 text-[10px] font-semibold">Scheduled</span>
              </div>
            </div>
          </div>

          {/* Guidelines */}
          <div className="glass-card rounded-2xl p-6 mb-8">
            <h2 className="font-heading text-xl font-bold text-foreground mb-4">📌 Exam Day Guidelines</h2>
            <ul className="space-y-2">
              {[
                "Carry your admit card and a valid photo ID to the examination center",
                "Arrive at least 30 minutes before the scheduled exam time",
                "Only approved stationery items are allowed inside the examination hall",
                "Mobile phones and electronic devices are strictly prohibited",
                "Read the question paper carefully before starting to answer",
                "Do not leave the exam hall without permission from the invigilator",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Downloads */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/downloads?category=examination-forms" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:shadow-lg transition-all">
              📄 Examination Forms
            </Link>
            <Link href="/notices?category=examinations" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-muted text-foreground text-sm font-medium hover:bg-muted/80 transition-all">
              📢 Exam Notices
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
