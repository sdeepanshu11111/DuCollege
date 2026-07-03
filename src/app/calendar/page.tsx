import type { Metadata } from "next";
import { MOCK_CALENDAR_EVENTS } from "@/lib/mock-data";
import { CALENDAR_EVENT_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Academic Calendar",
  description: "PGDAV College (Evening) academic calendar — semester dates, holidays, examinations, and college events.",
};

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function groupByMonth(events: typeof MOCK_CALENDAR_EVENTS) {
  const grouped: Record<string, typeof MOCK_CALENDAR_EVENTS> = {};
  events.forEach((e) => {
    const d = new Date(e.date);
    const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(e);
  });
  return Object.entries(grouped)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, events]) => {
      const [year, month] = key.split("-");
      return { label: `${MONTHS[parseInt(month)]} ${year}`, events };
    });
}

export default function CalendarPage() {
  const grouped = groupByMonth(MOCK_CALENDAR_EVENTS);

  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="absolute inset-0" style={{ backgroundImage: "var(--gradient-hero)" }} />
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-auto">
            <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 45V80H0V40Z" className="fill-background" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4 animate-slide-up">
            📅 Academic Calendar
          </h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Important dates, holidays, semester schedules, and college events
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-10 justify-center">
            {Object.entries(CALENDAR_EVENT_COLORS).map(([type, colors]) => (
              <div key={type} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className={cn("w-3 h-3 rounded-full", colors.dot)} />
                <span className="capitalize">{type}</span>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="space-y-10">
            {grouped.map((group) => (
              <div key={group.label}>
                <h2 className="font-heading text-lg font-bold text-foreground mb-4 sticky top-20 bg-background py-2 z-10">
                  {group.label}
                </h2>
                <div className="space-y-3">
                  {group.events.map((event) => {
                    const colors = CALENDAR_EVENT_COLORS[event.type];
                    const date = new Date(event.date);

                    return (
                      <div
                        key={event.id}
                        className={cn(
                          "glass-card rounded-xl p-4 flex items-center gap-4 border-l-4",
                          event.type === "holiday" && "border-l-red-500",
                          event.type === "semester" && "border-l-blue-500",
                          event.type === "examination" && "border-l-amber-500",
                          event.type === "orientation" && "border-l-green-500",
                          event.type === "event" && "border-l-purple-500"
                        )}
                      >
                        {/* Date box */}
                        <div className="w-14 h-14 rounded-xl bg-muted flex flex-col items-center justify-center flex-shrink-0">
                          <span className="text-lg font-bold text-foreground leading-none">
                            {date.getDate()}
                          </span>
                          <span className="text-[10px] text-muted-foreground uppercase">
                            {MONTHS[date.getMonth()].slice(0, 3)}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-foreground text-sm">{event.title}</h3>
                          {event.description && (
                            <p className="text-xs text-muted-foreground mt-0.5">{event.description}</p>
                          )}
                          {event.endDate && (
                            <p className="text-[10px] text-muted-foreground mt-1">
                              Until {new Date(event.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                            </p>
                          )}
                        </div>

                        <span className={cn(
                          "px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider flex-shrink-0",
                          colors.bg, colors.text
                        )}>
                          {event.type}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
