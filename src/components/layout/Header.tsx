"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ThemeProvider";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Track scroll for glass effect
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const cycleTheme = () => {
    const order: ("light" | "dark" | "system")[] = ["light", "dark", "system"];
    const idx = order.indexOf(theme);
    setTheme(order[(idx + 1) % order.length]);
  };

  const themeIcon = resolvedTheme === "dark" ? "🌙" : "☀️";

  return (
    <>
      <header
        id="main-header"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "glass-strong shadow-lg"
            : "bg-transparent"
        )}
      >
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#003366] via-[#0066cc] to-[#ffd700]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              id="site-logo"
              className="flex items-center gap-3 group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#003366] to-[#0066cc] text-white font-heading font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow">
                TB
              </div>
              <div className="hidden sm:block">
                <p className="font-heading font-bold text-sm leading-tight text-foreground">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              id="desktop-nav"
              className="hidden lg:flex items-center gap-1"
              ref={dropdownRef}
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  item.children?.some((c) => pathname === c.href);

                if (item.children) {
                  return (
                    <div key={item.label} className="relative">
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.label ? null : item.label
                          )
                        }
                        className={cn(
                          "px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1",
                          isActive
                            ? "text-primary bg-primary/5"
                            : "text-foreground/70 hover:text-foreground hover:bg-muted"
                        )}
                      >
                        {item.label}
                        <svg
                          className={cn(
                            "w-3.5 h-3.5 transition-transform duration-200",
                            activeDropdown === item.label && "rotate-180"
                          )}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {activeDropdown === item.label && (
                        <div className="absolute top-full left-0 mt-1 w-52 rounded-xl glass-strong overflow-hidden animate-slide-down">
                          <div className="py-1">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                  "block px-4 py-2.5 text-sm transition-colors",
                                  pathname === child.href
                                    ? "text-primary bg-primary/5 font-medium"
                                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                                )}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                      isActive
                        ? "text-primary bg-primary/5"
                        : "text-foreground/70 hover:text-foreground hover:bg-muted"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Theme toggle */}
              <button
                id="theme-toggle"
                onClick={cycleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-lg transition-all hover:bg-muted"
                aria-label={`Current theme: ${theme}. Click to change.`}
                title={`Theme: ${theme}`}
              >
                {themeIcon}
              </button>

              {/* Mobile menu button */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-lg lg:hidden transition-all hover:bg-muted"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <div className="relative w-5 h-4">
                  <span
                    className={cn(
                      "absolute left-0 block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300",
                      mobileOpen ? "top-1.5 rotate-45" : "top-0"
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 top-1.5 block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300",
                      mobileOpen ? "opacity-0 scale-0" : "opacity-100"
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300",
                      mobileOpen ? "top-1.5 -rotate-45" : "top-3"
                    )}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-background shadow-2xl transition-transform duration-300 ease-out lg:hidden overflow-y-auto",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#003366] via-[#0066cc] to-[#ffd700]" />
        <div className="px-6 py-6">
          {/* Close button */}
          <div className="flex justify-between items-center mb-8">
            <p className="font-heading font-bold text-lg text-foreground">Menu</p>
            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          {/* Mobile nav items */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label}>
                    <p className="px-3 py-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      {item.label}
                    </p>
                    <div className="ml-3 space-y-0.5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block px-3 py-2.5 text-sm rounded-lg transition-colors",
                            pathname === child.href
                              ? "text-primary bg-primary/5 font-medium"
                              : "text-foreground/70 hover:text-foreground hover:bg-muted"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                    pathname === item.href
                      ? "text-primary bg-primary/5"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-[68px]" />
    </>
  );
}
