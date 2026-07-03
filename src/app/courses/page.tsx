import Link from "next/link";
import type { Metadata } from "next";
import { MOCK_COURSES } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Courses",
  description: "Explore all undergraduate programmes offered at PGDAV College (Evening) — B.A. Programme, B.Com, B.A. Honours and more.",
};

export default function CoursesPage() {
  const departments = Array.from(new Set(MOCK_COURSES.map((c) => c.department)));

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
            📚 Our Courses
          </h1>
          <p className="text-white/70 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Discover the undergraduate programmes offered at PGDAV College (Evening)
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {MOCK_COURSES.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.slug}`}
                id={`course-${course.slug}`}
                className="glass-card group rounded-2xl overflow-hidden"
              >
                {/* Top gradient bar */}
                <div className="h-2 bg-gradient-to-r from-[#003366] to-[#0066cc]" />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      {course.department}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-200 mb-2">
                    {course.name}
                  </h3>

                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                    {course.overview}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      {course.semesters.length} Semesters
                    </span>
                    <span className="text-xs text-primary font-medium group-hover:underline flex items-center gap-1">
                      View Details
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
