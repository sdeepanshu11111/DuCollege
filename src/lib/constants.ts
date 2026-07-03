import type { NavItem, Stat } from "./types";

// ─── Site Metadata ─────────────────────────────────────────────
export const SITE_CONFIG = {
  name: "Team Believe PGDAV Help Desk",
  tagline: "Helping Students Since 2014",
  description:
    "Your one-stop destination for PGDAV College notices, courses, academic updates, and student resources.",
  url: "https://pgdavhelpdesk.in",
  college: "PGDAV College (Evening)",
  university: "University of Delhi",
  founded: 2014,
} as const;

// ─── Navigation ────────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Notices", href: "/notices" },
  {
    label: "Academics",
    href: "#",
    children: [
      { label: "Courses", href: "/courses" },
      { label: "Departments", href: "/departments" },
      { label: "Faculty", href: "/faculty" },
      { label: "Academic Calendar", href: "/calendar" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Examinations", href: "/examinations" },
  { label: "Results", href: "/results" },
  { label: "Downloads", href: "/downloads" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

// ─── Quick Access Cards ────────────────────────────────────────
export const QUICK_ACCESS_ITEMS = [
  {
    title: "Latest Notices",
    description: "Stay updated with the latest announcements",
    href: "/notices",
    icon: "📢",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Courses",
    description: "Explore all available programmes",
    href: "/courses",
    icon: "📚",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Timetable",
    description: "Check your class schedule",
    href: "/downloads?category=timetable",
    icon: "🕐",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Academic Calendar",
    description: "Important dates and events",
    href: "/calendar",
    icon: "📅",
    gradient: "from-purple-500 to-violet-600",
  },
  {
    title: "Results",
    description: "Check your examination results",
    href: "/results",
    icon: "📊",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    title: "Downloads",
    description: "Forms, prospectus, and more",
    href: "/downloads",
    icon: "📥",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Faculty",
    description: "Meet our esteemed professors",
    href: "/faculty",
    icon: "👨‍🏫",
    gradient: "from-lime-500 to-green-600",
  },
  {
    title: "FAQs",
    description: "Find answers to common questions",
    href: "/faqs",
    icon: "❓",
    gradient: "from-fuchsia-500 to-purple-600",
  },
] as const;

// ─── Stats ─────────────────────────────────────────────────────
export const STATS: Stat[] = [
  { label: "Students Helped", value: 15000, suffix: "+", icon: "🎓" },
  { label: "Notices Published", value: 2500, suffix: "+", icon: "📋" },
  { label: "Years Active", value: 11, suffix: "", icon: "⏳" },
  { label: "Volunteers", value: 50, suffix: "+", icon: "🤝" },
];

// ─── Notice Categories ─────────────────────────────────────────
export const NOTICE_CATEGORIES = [
  { value: "all", label: "All Notices", color: "bg-gray-500" },
  { value: "academic", label: "Academic", color: "bg-blue-500" },
  { value: "admissions", label: "Admissions", color: "bg-green-500" },
  { value: "examinations", label: "Examinations", color: "bg-red-500" },
  { value: "placements", label: "Placements", color: "bg-purple-500" },
  { value: "scholarships", label: "Scholarships", color: "bg-amber-500" },
  { value: "events", label: "Events", color: "bg-pink-500" },
  { value: "circulars", label: "Circulars", color: "bg-teal-500" },
] as const;

// ─── Download Categories ───────────────────────────────────────
export const DOWNLOAD_CATEGORIES = [
  { value: "all", label: "All Files" },
  { value: "prospectus", label: "Prospectus" },
  { value: "fee-structure", label: "Fee Structure" },
  { value: "forms", label: "Forms" },
  { value: "timetable", label: "Time Table" },
  { value: "academic-calendar", label: "Academic Calendar" },
  { value: "examination-forms", label: "Examination Forms" },
  { value: "migration-forms", label: "Migration Forms" },
  { value: "character-certificate", label: "Character Certificate" },
] as const;

// ─── Social Links ──────────────────────────────────────────────
export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/919999999999",
  email: "teambelieve.pgdav@gmail.com",
  instagram: "https://instagram.com/teambelieve_pgdav",
  twitter: "https://twitter.com/teambelievepgdav",
} as const;

// ─── Calendar Event Types ──────────────────────────────────────
export const CALENDAR_EVENT_COLORS = {
  holiday: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-300", dot: "bg-red-500" },
  semester: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-300", dot: "bg-blue-500" },
  examination: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
  orientation: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-300", dot: "bg-green-500" },
  event: { bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-700 dark:text-purple-300", dot: "bg-purple-500" },
} as const;
