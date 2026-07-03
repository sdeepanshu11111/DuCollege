"use client";

import { useState, useMemo } from "react";
import { MOCK_FACULTY, MOCK_DEPARTMENTS } from "@/lib/mock-data";

export default function FacultyPage() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("all");

  const departments = Array.from(new Set(MOCK_FACULTY.map((f) => f.department)));

  const filtered = useMemo(() => {
    return MOCK_FACULTY.filter((f) => {
      const matchDept = dept === "all" || f.department === dept;
      const matchSearch =
        !search ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.designation.toLowerCase().includes(search.toLowerCase()) ||
        f.specialization?.toLowerCase().includes(search.toLowerCase());
      return matchDept && matchSearch;
    });
  }, [dept, search]);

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
            👨‍🏫 Faculty Directory
          </h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Meet the esteemed faculty of PGDAV College (Evening)
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="faculty-search"
                type="search"
                placeholder="Search by name, designation, or specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setDept("all")}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${dept === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                All Departments
              </button>
              {departments.map((d) => (
                <button
                  key={d}
                  onClick={() => setDept(d)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${dept === d ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Faculty Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
            {filtered.map((f) => (
              <div key={f.id} className="glass-card group rounded-2xl p-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#003366] to-[#0066cc] flex items-center justify-center text-white font-heading font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {f.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{f.name}</h3>
                <p className="text-xs text-primary font-medium mb-1">{f.designation}</p>
                <p className="text-xs text-muted-foreground mb-3">{f.department}</p>

                {f.specialization && (
                  <p className="text-[11px] text-muted-foreground mb-3 italic">
                    &ldquo;{f.specialization}&rdquo;
                  </p>
                )}

                <div className="pt-3 border-t border-border space-y-1.5">
                  <a href={`mailto:${f.email}`} className="block text-xs text-primary hover:underline truncate">
                    ✉️ {f.email}
                  </a>
                  <p className="text-[11px] text-muted-foreground">
                    🕐 {f.officeHours}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-heading font-semibold text-foreground mb-2">No faculty found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filter</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
