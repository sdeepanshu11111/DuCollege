import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import DashboardSidebar from "@/components/layout/DashboardSidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/auth/login");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        <DashboardSidebar
          userRole={(session.user as any)?.role || "student"}
          userName={session.user?.name || session.user?.email || "Student User"}
        />
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}
