"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { SOCIAL_LINKS, SITE_CONFIG } from "@/lib/constants";
import { MOCK_VOLUNTEERS } from "@/lib/mock-data";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to the backend
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 45V80H0V40Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up text-balance">
            Help{" "}
            <span className="bg-gradient-to-r from-[#ffd700] to-[#ffb700] bg-clip-text text-transparent">
              Desk
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            We&apos;re here to help! Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp"
              className="glass-card rounded-2xl p-8 text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-green-500/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                💬
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-1">WhatsApp</h3>
              <p className="text-sm text-muted-foreground">Quick response via chat</p>
              <p className="text-xs text-primary mt-2 font-medium">Chat Now →</p>
            </a>

            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              id="contact-email"
              className="glass-card rounded-2xl p-8 text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-blue-500/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                ✉️
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-1">Email</h3>
              <p className="text-sm text-muted-foreground">{SOCIAL_LINKS.email}</p>
              <p className="text-xs text-primary mt-2 font-medium">Send Email →</p>
            </a>

            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-instagram"
              className="glass-card rounded-2xl p-8 text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-pink-500/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                📸
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-1">Instagram</h3>
              <p className="text-sm text-muted-foreground">@teambelieve_pgdav</p>
              <p className="text-xs text-primary mt-2 font-medium">Follow Us →</p>
            </a>
          </div>

          {/* Contact Form + Info */}
          <div className="grid md:grid-cols-5 gap-12">
            {/* Form */}
            <div className="md:col-span-3">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                Send us a Message
              </h2>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm animate-slide-down">
                  ✅ Your message has been sent successfully! We&apos;ll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email-input"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                    placeholder="Describe your query in detail..."
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:shadow-lg transition-all duration-200"
                >
                  Send Message
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>

            {/* Info Sidebar */}
            <div className="md:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                College Address
              </h2>
              <div className="glass-card rounded-2xl p-6 mb-6">
                <h3 className="font-heading font-semibold text-foreground mb-2">
                  {SITE_CONFIG.college}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {SITE_CONFIG.university}
                  <br />
                  Nehru Nagar, Ring Road
                  <br />
                  New Delhi - 110065
                  <br />
                  India
                </p>
              </div>

              <h3 className="font-heading font-semibold text-foreground mb-4">
                Volunteer Team
              </h3>
              <div className="space-y-3">
                {MOCK_VOLUNTEERS.slice(0, 4).map((vol) => (
                  <div key={vol.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#003366] to-[#0066cc] flex items-center justify-center text-white font-bold text-xs">
                      {vol.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{vol.name}</p>
                      <p className="text-xs text-muted-foreground">{vol.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
