/**
 * Format an ISO date string to a human-readable format
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Format a date for relative display (e.g., "2 days ago")
 */
export function relativeDate(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

/**
 * Slugify a string for URL-safe identifiers
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/**
 * Truncate text to a given length with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

/**
 * Get the appropriate file icon based on file type
 */
export function getFileIcon(fileType: string): string {
  const icons: Record<string, string> = {
    pdf: "📄",
    doc: "📝",
    xlsx: "📊",
    zip: "📦",
  };
  return icons[fileType] || "📁";
}

/**
 * Create a category badge color class based on notice category
 */
export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    academic: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    admissions: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    examinations: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
    placements: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
    scholarships: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    events: "bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300",
    circulars: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
  };
  return colors[category] || "bg-gray-100 text-gray-800 dark:bg-gray-900/40 dark:text-gray-300";
}

/**
 * cn – merge Tailwind class names (simple version)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
