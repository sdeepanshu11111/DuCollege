import Link from "next/link";
import { notFound } from "next/navigation";
import { MOCK_NOTICES } from "@/lib/mock-data";
import { formatDate, getCategoryColor, cn } from "@/lib/utils";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const notice = MOCK_NOTICES.find((n) => n.id === id);
  if (!notice) return { title: "Notice Not Found" };
  return {
    title: notice.title,
    description: notice.summary,
  };
}

export default async function NoticeDetailPage({ params }: Props) {
  const { id } = await params;
  const notice = MOCK_NOTICES.find((n) => n.id === id);

  if (!notice) notFound();

  const relatedNotices = MOCK_NOTICES.filter(
    (n) => n.category === notice.category && n.id !== notice.id
  ).slice(0, 3);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path d="M0 30C360 60 720 0 1080 30C1260 45 1380 37.5 1440 33.75V60H0V30Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
            <Link href="/" className="hover:text-white/80 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/notices" className="hover:text-white/80 transition-colors">Notices</Link>
            <span>/</span>
            <span className="text-white/70 truncate max-w-[200px]">{notice.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={cn(
              "text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full",
              getCategoryColor(notice.category)
            )}>
              {notice.category}
            </span>
            {notice.isImportant && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-500/20 text-red-300">
                ⚡ Important
              </span>
            )}
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4 text-balance animate-slide-up">
            {notice.title}
          </h1>

          <time className="text-sm text-white/50">{formatDate(notice.date)}</time>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-2xl p-8">
            <div className="prose prose-sm max-w-none text-foreground">
              <p className="text-muted-foreground leading-relaxed text-base">
                {notice.content}
              </p>
            </div>

            {/* Tags */}
            {notice.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-xs font-medium text-muted-foreground mb-2">Tags:</p>
                <div className="flex flex-wrap gap-2">
                  {notice.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full bg-muted text-xs text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-3">
              {notice.pdfUrl && (
                <a
                  href={notice.pdfUrl}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-500/20 transition-colors"
                >
                  📄 Download PDF
                </a>
              )}
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-muted text-muted-foreground text-sm font-medium hover:bg-muted/80 transition-colors">
                📤 Share
              </button>
            </div>
          </div>

          {/* Related Notices */}
          {relatedNotices.length > 0 && (
            <div className="mt-12">
              <h2 className="font-heading text-xl font-bold text-foreground mb-6">Related Notices</h2>
              <div className="grid gap-4">
                {relatedNotices.map((n) => (
                  <Link
                    key={n.id}
                    href={`/notices/${n.id}`}
                    className="glass-card group rounded-xl p-5 flex items-center gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">
                        {n.title}
                      </h3>
                      <time className="text-xs text-muted-foreground">{formatDate(n.date)}</time>
                    </div>
                    <svg className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back link */}
          <div className="mt-8">
            <Link href="/notices" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to all notices
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
