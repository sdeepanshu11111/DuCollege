import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { MOCK_VOLUNTEERS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "About Team Believe",
  description:
    "Learn about Team Believe PGDAV Help Desk — a student-run initiative helping PGDAV College students since 2014.",
};

const TIMELINE = [
  { year: "2014", title: "Team Believe Founded", description: "A group of passionate students started Team Believe to help fellow students navigate college life." },
  { year: "2016", title: "WhatsApp Help Desk Launched", description: "Started a WhatsApp helpline to answer student queries in real-time." },
  { year: "2018", title: "Social Media Expansion", description: "Expanded to Instagram and Facebook, reaching thousands of students with updates." },
  { year: "2020", title: "Digital Transformation", description: "Pivoted to fully digital support during the pandemic, helping students with online exams and admissions." },
  { year: "2022", title: "Community Growth", description: "Grew to 50+ active volunteers and helped over 10,000 students." },
  { year: "2024", title: "Website Launch", description: "Launched this comprehensive student portal for centralized access to all college resources." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-80 h-80 bg-[#ffd700]/8 rounded-full blur-3xl animate-float" />
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 45V80H0V40Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-medium mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[#ffd700]" />
            Since {SITE_CONFIG.founded}
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up text-balance">
            About{" "}
            <span className="bg-gradient-to-r from-[#ffd700] to-[#ffb700] bg-clip-text text-transparent">
              Team Believe
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            A student-driven initiative dedicated to empowering PGDAV College students
            with knowledge, guidance, and support.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Team Believe was founded in 2014 with a simple yet powerful vision — to reduce the time
                students spend searching for information by organizing official college updates into a
                clean, accessible format.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We believe that every student deserves easy access to information that shapes their
                academic journey. From admission notices to exam datesheets, from scholarship updates
                to career guidance — we bring it all to your fingertips.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of student volunteers works tirelessly to verify, organize, and share
                information through multiple channels including this website, WhatsApp groups,
                and social media.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Our Goal</h3>
                <p className="text-xs text-muted-foreground">3-click access to any information</p>
              </div>
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl mb-2">❤️</div>
                <h3 className="font-heading font-semibold text-foreground mb-1">By Students</h3>
                <p className="text-xs text-muted-foreground">Made with love for the community</p>
              </div>
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl mb-2">🤝</div>
                <h3 className="font-heading font-semibold text-foreground mb-1">50+ Volunteers</h3>
                <p className="text-xs text-muted-foreground">Dedicated student team</p>
              </div>
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl mb-2">📱</div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Multi-Platform</h3>
                <p className="text-xs text-muted-foreground">Web, WhatsApp & Social</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-12 text-center">Our Journey</h2>
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

            <div className="space-y-12">
              {TIMELINE.map((item, idx) => (
                <div
                  key={item.year}
                  className={`relative flex items-start gap-6 sm:gap-12 ${
                    idx % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] ${idx % 2 === 0 ? "sm:text-right sm:pr-8" : "sm:text-left sm:pl-8 sm:ml-auto"}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-2">
                      {item.year}
                    </span>
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Our Team</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The passionate volunteers who make Team Believe possible
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {MOCK_VOLUNTEERS.map((vol) => (
              <div key={vol.id} className="glass-card rounded-2xl p-5 text-center group">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-[#003366] to-[#0066cc] flex items-center justify-center text-white font-heading font-bold text-xl group-hover:scale-110 transition-transform duration-300">
                  {vol.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-heading font-semibold text-sm text-foreground">{vol.name}</h3>
                <p className="text-xs text-muted-foreground">{vol.role}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-0.5">{vol.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
            Want to Join Team Believe?
          </h2>
          <p className="text-muted-foreground mb-8">
            We&apos;re always looking for passionate students who want to make a difference.
            Get in touch with us!
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:shadow-lg transition-all duration-200"
          >
            Contact Us
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
