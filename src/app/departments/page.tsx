import type { Metadata } from "next";
import Link from "next/link";
import { MOCK_DEPARTMENTS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Departments",
  description: "Explore all academic departments at PGDAV College (Evening) — Commerce, English, Hindi, Political Science, History, and Economics.",
};

export default function DepartmentsPage() {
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
            🏛️ Departments
          </h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Academic departments at PGDAV College (Evening)
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {MOCK_DEPARTMENTS.map((dept) => (
              <div key={dept.id} className="glass-card group rounded-2xl overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-[#003366] to-[#0066cc]" />
                <div className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                    🏛️
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                    {dept.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {dept.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                    <span>HOD: {dept.hod}</span>
                    <span>{dept.coursesCount} Course{dept.coursesCount > 1 ? "s" : ""}</span>
                  </div>
                  <Link
                    href={`/faculty?dept=${dept.slug}`}
                    className="mt-4 block text-xs text-primary font-medium hover:underline"
                  >
                    View Faculty →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
