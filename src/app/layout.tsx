import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Team Believe PGDAV Help Desk Since 2014 | Student Portal",
    template: "%s | Team Believe PGDAV Help Desk",
  },
  description:
    "Your one-stop destination for PGDAV College notices, courses, academic updates, FAQs, forms, and student resources. Helping students since 2014.",
  keywords: [
    "PGDAV College",
    "PGDAV Evening",
    "Team Believe",
    "Student Help Desk",
    "University of Delhi",
    "DU Notices",
    "College Portal",
  ],
  authors: [{ name: "Team Believe PGDAV" }],
  openGraph: {
    title: "Team Believe PGDAV Help Desk Since 2014",
    description:
      "Your one-stop destination for PGDAV College notices, courses, academic updates, and student resources.",
    siteName: "Team Believe PGDAV Help Desk",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
