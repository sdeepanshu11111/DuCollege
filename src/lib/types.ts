// ─── Notice ────────────────────────────────────────────────────
export type NoticeCategory =
  | "academic"
  | "admissions"
  | "examinations"
  | "placements"
  | "scholarships"
  | "events"
  | "circulars";

export interface Notice {
  id: string;
  title: string;
  category: NoticeCategory;
  date: string; // ISO date string
  summary: string;
  content: string;
  pdfUrl?: string;
  isImportant: boolean;
  tags: string[];
}

// ─── Course ────────────────────────────────────────────────────
export interface Semester {
  number: number;
  subjects: string[];
}

export interface Course {
  id: string;
  slug: string;
  name: string;
  department: string;
  duration: string;
  eligibility: string;
  overview: string;
  semesters: Semester[];
  importantLinks: { label: string; url: string }[];
  previousPapersUrl?: string;
}

// ─── Faculty ───────────────────────────────────────────────────
export interface Faculty {
  id: string;
  name: string;
  department: string;
  designation: string;
  email: string;
  officeHours: string;
  photoUrl: string;
  specialization?: string;
}

// ─── Department ────────────────────────────────────────────────
export interface Department {
  id: string;
  name: string;
  slug: string;
  hod: string;
  coursesCount: number;
  description: string;
}

// ─── Calendar Event ────────────────────────────────────────────
export type CalendarEventType =
  | "holiday"
  | "semester"
  | "examination"
  | "orientation"
  | "event";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  type: CalendarEventType;
  description?: string;
}

// ─── Download ──────────────────────────────────────────────────
export type DownloadCategory =
  | "prospectus"
  | "fee-structure"
  | "forms"
  | "timetable"
  | "academic-calendar"
  | "examination-forms"
  | "migration-forms"
  | "character-certificate";

export interface DownloadItem {
  id: string;
  title: string;
  category: DownloadCategory;
  fileUrl: string;
  fileSize: string;
  uploadDate: string;
  fileType: "pdf" | "doc" | "xlsx" | "zip";
}

// ─── FAQ ───────────────────────────────────────────────────────
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// ─── Volunteer ─────────────────────────────────────────────────
export interface Volunteer {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  year: string;
}

// ─── Navigation ────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
}

// ─── Stats ─────────────────────────────────────────────────────
export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
}
