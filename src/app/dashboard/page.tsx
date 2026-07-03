import { auth } from "@/lib/auth";
import Link from "next/link";
import { MOCK_NOTICES } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  const userName = session?.user?.name || "Student";
  const userRole = (session?.user as any)?.role || "student";

  // Get important notices
  const importantNotices = MOCK_NOTICES.filter((n) => n.isImportant).slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Card */}
      <div className="glass rounded-2xl p-6 md:p-8 bg-gradient-to-br from-[#003366]/5 via-[#0066cc]/5 to-transparent border border-border">
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
          Welcome back, {userName}!
        </h1>
        <p className="text-muted-foreground mt-2 text-sm md:text-base">
          This is your personal help desk dashboard. Here you can view academic calendars, download schedules, check results, and access support resources.
        </p>
      </div>

      {/* Grid sections */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Important Notices */}
        <div className="glass rounded-2xl p-6 border border-border flex flex-col">
          <h2 className="font-heading text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <span>📢</span> Important Notices
          </h2>
          <div className="space-y-3 flex-1">
            {importantNotices.map((notice) => (
              <Link
                key={notice.id}
                href={`/notices/${notice.id}`}
                className="block p-3 rounded-xl bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 transition-colors"
              >
                <p className="text-sm font-semibold text-foreground line-clamp-1">{notice.title}</p>
                <div className="flex items-center justify-between mt-1 text-[11px] text-muted-foreground">
                  <span className="capitalize">{notice.category}</span>
                  <span>{formatDate(notice.date)}</span>
                </div>
              </Link>
            ))}
          </div>
          <Link
            href="/notices"
            className="text-xs text-primary font-medium hover:underline mt-4 inline-flex items-center gap-1"
          >
            View All Notices →
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-2xl p-6 border border-border">
          <h2 className="font-heading text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <span>⚡</span> Quick Links
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/dashboard/timetable"
              className="p-4 rounded-xl bg-muted hover:bg-muted/80 text-center transition-colors border border-border"
            >
              <span className="text-2xl block mb-1">🕐</span>
              <span className="text-xs font-semibold text-foreground">Timetable</span>
            </Link>
            <Link
              href="/dashboard/profile"
              className="p-4 rounded-xl bg-muted hover:bg-muted/80 text-center transition-colors border border-border"
            >
              <span className="text-2xl block mb-1">👤</span>
              <span className="text-xs font-semibold text-foreground">My Profile</span>
            </Link>
            <Link
              href="/downloads"
              className="p-4 rounded-xl bg-muted hover:bg-muted/80 text-center transition-colors border border-border"
            >
              <span className="text-2xl block mb-1">📥</span>
              <span className="text-xs font-semibold text-foreground">Downloads</span>
            </Link>
            <Link
              href="/results"
              className="p-4 rounded-xl bg-muted hover:bg-muted/80 text-center transition-colors border border-border"
            >
              <span className="text-2xl block mb-1">📊</span>
              <span className="text-xs font-semibold text-foreground">Results</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Support Box */}
      <div className="glass rounded-2xl p-6 border border-border bg-gradient-to-r from-[#ffd700]/5 to-transparent flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-semibold text-foreground">Need help or support with anything?</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Our student volunteer desk (Team Believe) is available to answer all your academic and college related queries.
          </p>
        </div>
        <Link
          href="/contact"
          className="px-4 py-2 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:shadow-lg transition-all whitespace-nowrap"
        >
          Contact Help Desk
        </Link>
      </div>
    </div>
  );
}
