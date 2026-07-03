import Link from "next/link";
import { SITE_CONFIG, NAV_ITEMS, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  const quickLinks = NAV_ITEMS.filter(
    (i) => !i.children && i.href !== "/"
  ).slice(0, 6);

  const academicLinks = NAV_ITEMS.find((i) => i.label === "Academics")?.children || [];

  return (
    <footer id="main-footer" className="relative mt-auto">
      {/* Top gradient line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#003366] via-[#0066cc] to-[#ffd700]" />

      <div className="bg-[#001d3d] text-gray-300">
        {/* Main footer content */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#003366] to-[#0066cc] text-white font-bold text-lg">
                  TB
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm leading-tight">
                    {SITE_CONFIG.name}
                  </p>
                  <p className="text-[10px] text-gray-400 leading-tight">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                A student-run initiative dedicated to helping PGDAV College students navigate
                their academic journey since 2014.
              </p>
              <p className="text-xs text-gray-500">
                {SITE_CONFIG.college}
                <br />
                {SITE_CONFIG.university}
                <br />
                Nehru Nagar, New Delhi - 110065
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-[#ffd700] transition-colors duration-200 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#ffd700]/40" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Academics */}
            <div>
              <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
                Academics
              </h3>
              <ul className="space-y-2.5">
                {academicLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-[#ffd700] transition-colors duration-200 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#ffd700]/40" />
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/admissions"
                    className="text-sm text-gray-400 hover:text-[#ffd700] transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#ffd700]/40" />
                    Admissions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/examinations"
                    className="text-sm text-gray-400 hover:text-[#ffd700] transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#ffd700]/40" />
                    Examinations
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-4">
                Get in Touch
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="text-sm text-gray-400 hover:text-[#ffd700] transition-colors duration-200 flex items-center gap-2"
                  >
                    <span>✉️</span>
                    {SOCIAL_LINKS.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-[#ffd700] transition-colors duration-200 flex items-center gap-2"
                  >
                    <span>💬</span>
                    WhatsApp Help Desk
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-[#ffd700] transition-colors duration-200 flex items-center gap-2"
                  >
                    <span>📸</span>
                    @teambelieve_pgdav
                  </a>
                </li>
              </ul>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#003366] to-[#0066cc] text-white text-sm font-medium hover:shadow-lg hover:shadow-blue-900/30 transition-all duration-200"
                >
                  Contact Help Desk
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-500 text-center sm:text-left">
                © {new Date().getFullYear()} {SITE_CONFIG.name}. Made with ❤️ by
                students, for students.
              </p>
              <div className="flex items-center gap-4">
                <Link href="/about" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                  About Us
                </Link>
                <span className="text-gray-700">•</span>
                <Link href="/contact" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                  Contact
                </Link>
                <span className="text-gray-700">•</span>
                <span className="text-xs text-gray-500">
                  Since {SITE_CONFIG.founded}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
