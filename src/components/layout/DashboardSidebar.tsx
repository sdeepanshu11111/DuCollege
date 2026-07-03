"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  userRole?: string;
  userName?: string;
}

export default function DashboardSidebar({ userRole = "student", userName = "Student User" }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { label: "Dashboard Home", href: "/dashboard", icon: "🏠" },
    { label: "Personal Profile", href: "/dashboard/profile", icon: "👤" },
    { label: "Timetable & Classes", href: "/dashboard/timetable", icon: "🕐" },
    { label: "My Results Guide", href: "/results", icon: "📊" },
    { label: "Important Notices", href: "/notices", icon: "📢" },
  ];

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 glass rounded-2xl p-6 lg:sticky lg:top-24 flex flex-col gap-6">
      {/* User Info Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#003366] to-[#0066cc] flex items-center justify-center text-white font-heading font-bold text-sm">
          {userName.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{userName}</p>
          <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary mt-0.5">
            {userRole}
          </span>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 flex flex-col gap-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}

        {userRole === "admin" && (
          <Link
            href="/admin"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-amber-600 hover:bg-amber-500/10 dark:text-amber-400 mt-4 border border-dashed border-amber-500/30"
          >
            <span className="text-lg">⚙️</span>
            Admin Dashboard
          </Link>
        )}
      </nav>

      {/* Logout button */}
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-500/10 mt-auto border border-transparent hover:border-red-500/20 transition-all"
      >
        <span className="text-lg">🚪</span>
        Sign Out
      </button>
    </aside>
  );
}
