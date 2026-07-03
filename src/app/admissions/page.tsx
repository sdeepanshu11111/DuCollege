import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Admission information for PGDAV College (Evening) — eligibility, process, important dates, and how to apply.",
};

const ADMISSION_STEPS = [
  { step: 1, title: "Check Eligibility", description: "Review the eligibility criteria for your desired programme on the Courses page." },
  { step: 2, title: "Register on DU Portal", description: "Create an account on the University of Delhi admission portal at admission.uod.ac.in." },
  { step: 3, title: "Fill Application Form", description: "Complete the application form with personal, academic, and programme details." },
  { step: 4, title: "Upload Documents", description: "Upload scanned copies of mark sheets, photographs, signatures, and category certificates (if applicable)." },
  { step: 5, title: "Pay Application Fee", description: "Pay the application fee through the online payment gateway." },
  { step: 6, title: "Select PGDAV College (Evening)", description: "Choose PGDAV College (Evening) as one of your preferred colleges." },
  { step: 7, title: "Track Application", description: "Monitor your application status and merit list announcements on the portal." },
];

export default function AdmissionsPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#ffd700]/8 rounded-full blur-3xl animate-float" />
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 45V80H0V40Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4 animate-slide-up">
            🎓 Admissions 2026-27
          </h1>
          <p className="text-white/70 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Your guide to admission at PGDAV College (Evening), University of Delhi
          </p>
          <div className="mt-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <a
              href="https://admission.uod.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#ffb700] text-[#1a1a2e] font-semibold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              Apply on DU Portal
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Key Dates */}
          <div className="glass-card rounded-2xl p-6 mb-12 border-l-4 border-l-[#ffd700]">
            <h2 className="font-heading text-xl font-bold text-foreground mb-4">📌 Important Dates</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <span className="text-xs text-muted-foreground w-40">Application Start</span>
                <span className="text-sm font-medium text-foreground">1st June 2026</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <span className="text-xs text-muted-foreground w-40">Application Deadline</span>
                <span className="text-sm font-medium text-foreground">31st July 2026</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <span className="text-xs text-muted-foreground w-40">Merit List Release</span>
                <span className="text-sm font-medium text-foreground">10th August 2026</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <span className="text-xs text-muted-foreground w-40">Classes Begin</span>
                <span className="text-sm font-medium text-foreground">15th August 2026</span>
              </div>
            </div>
          </div>

          {/* Steps */}
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">How to Apply</h2>
          <div className="space-y-4 mb-12">
            {ADMISSION_STEPS.map((s) => (
              <div key={s.step} className="glass-card rounded-xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#003366] to-[#0066cc] flex items-center justify-center text-white font-heading font-bold text-sm flex-shrink-0">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm mb-0.5">{s.title}</h3>
                  <p className="text-xs text-muted-foreground">{s.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Programmes */}
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Available Programmes</h2>
          <div className="glass-card rounded-2xl p-6 mb-12">
            <p className="text-sm text-muted-foreground mb-4">
              Explore all programmes offered at PGDAV College (Evening):
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:shadow-lg transition-all"
            >
              View All Courses
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Help */}
          <div className="text-center">
            <h3 className="font-heading font-semibold text-foreground mb-2">Need Admission Guidance?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Our volunteers can help you with the admission process
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-muted text-foreground text-sm font-medium hover:bg-muted/80 transition-all"
            >
              💬 Contact Help Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
