import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Results",
  description: "Check your PGDAV College (Evening) examination results via official University of Delhi portals.",
};

const RESULT_PORTALS = [
  {
    title: "University of Delhi Results",
    description: "Official result portal for all DU examinations",
    url: "http://result.uod.ac.in",
    icon: "🏛️",
  },
  {
    title: "DU Student Portal (SAMARTH)",
    description: "Check results, download mark sheets via SAMARTH",
    url: "https://samarth.uod.ac.in",
    icon: "📱",
  },
  {
    title: "Examination Department",
    description: "University of Delhi Examination Department",
    url: "http://exam.du.ac.in",
    icon: "📝",
  },
];

const STEPS = [
  { step: 1, title: "Visit the Result Portal", description: "Go to result.uod.ac.in or the SAMARTH portal." },
  { step: 2, title: "Enter Your Roll Number", description: "Enter your examination roll number as printed on your admit card." },
  { step: 3, title: "Select Examination", description: "Choose the correct examination name and year from the dropdown." },
  { step: 4, title: "View & Download", description: "Your result will be displayed. Download or print it for your records." },
];

export default function ResultsPage() {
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
            📊 Examination Results
          </h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Access official result portals and learn how to check your results
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Result Portals */}
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
            Official Result Portals
          </h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-16">
            {RESULT_PORTALS.map((portal) => (
              <a
                key={portal.title}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{portal.icon}</div>
                <h3 className="font-heading font-semibold text-foreground text-sm mb-1">{portal.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">{portal.description}</p>
                <span className="text-xs text-primary font-medium">Visit Portal →</span>
              </a>
            ))}
          </div>

          {/* How to Check */}
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
            How to Check Your Result
          </h2>
          <div className="space-y-4 mb-16">
            {STEPS.map((s) => (
              <div key={s.step} className="glass-card rounded-xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-bold flex-shrink-0">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm mb-0.5">{s.title}</h3>
                  <p className="text-xs text-muted-foreground">{s.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="glass-card rounded-2xl p-6 border-l-4 border-l-amber-500">
            <h3 className="font-heading font-semibold text-foreground mb-2">⚠️ Important Note</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Results are hosted on official University of Delhi servers. If you face any issues accessing your result,
              please contact the examination branch or reach out to our{" "}
              <Link href="/contact" className="text-primary hover:underline">Help Desk</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
