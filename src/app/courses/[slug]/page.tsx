"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MOCK_COURSES, MOCK_FACULTY } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { use } from "react";

interface Props {
  params: Promise<{ slug: string }>;
}

export default function CourseDetailPage({ params }: Props) {
  const { slug } = use(params);
  const course = MOCK_COURSES.find((c) => c.slug === slug);
  const [activeSemester, setActiveSemester] = useState(1);

  if (!course) notFound();

  const departmentFaculty = MOCK_FACULTY.filter(
    (f) => f.department === course.department
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path d="M0 30C360 60 720 0 1080 30C1260 45 1380 37.5 1440 33.75V60H0V30Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-white/80 transition-colors">Courses</Link>
            <span>/</span>
            <span className="text-white/70">{course.name}</span>
          </nav>

          <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-white/80 border border-white/15 mb-4">
            {course.department}
          </span>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 animate-slide-up">
            {course.name}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            <span>⏱ {course.duration}</span>
            <span>📖 {course.semesters.length} Semesters</span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-heading text-xl font-bold text-foreground mb-4">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{course.overview}</p>
              </div>

              {/* Eligibility */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-heading text-xl font-bold text-foreground mb-4">Eligibility</h2>
                <p className="text-muted-foreground leading-relaxed">{course.eligibility}</p>
              </div>

              {/* Semester-wise Syllabus */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-heading text-xl font-bold text-foreground mb-4">Semester-wise Syllabus</h2>

                {/* Semester tabs */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.semesters.map((sem) => (
                    <button
                      key={sem.number}
                      onClick={() => setActiveSemester(sem.number)}
                      className={cn(
                        "px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                        activeSemester === sem.number
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      )}
                    >
                      Semester {sem.number}
                    </button>
                  ))}
                </div>

                {/* Active semester subjects */}
                {course.semesters
                  .filter((s) => s.number === activeSemester)
                  .map((sem) => (
                    <div key={sem.number} className="space-y-2 animate-fade-in">
                      {sem.subjects.map((subj, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                        >
                          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-sm text-foreground">{subj}</span>
                        </div>
                      ))}
                    </div>
                  ))}
              </div>

              {/* Faculty */}
              {departmentFaculty.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-4">Faculty</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {departmentFaculty.map((f) => (
                      <div key={f.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#003366] to-[#0066cc] flex items-center justify-center text-white font-bold text-sm">
                          {f.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{f.name}</p>
                          <p className="text-xs text-muted-foreground">{f.designation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info Card */}
              <div className="glass-card rounded-2xl p-6 sticky top-24">
                <h3 className="font-heading font-semibold text-foreground mb-4">Quick Info</h3>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-xs text-muted-foreground">Duration</dt>
                    <dd className="text-sm font-medium text-foreground">{course.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Department</dt>
                    <dd className="text-sm font-medium text-foreground">{course.department}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Semesters</dt>
                    <dd className="text-sm font-medium text-foreground">{course.semesters.length}</dd>
                  </div>
                </dl>

                {/* Important Links */}
                {course.importantLinks.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-border">
                    <h4 className="text-xs font-medium text-muted-foreground mb-3">Important Links</h4>
                    <div className="space-y-2">
                      {course.importantLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-sm text-primary hover:underline"
                        >
                          🔗 {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6">
                  <Link
                    href="/admissions"
                    className="block w-full text-center px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:shadow-lg transition-all duration-200"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
