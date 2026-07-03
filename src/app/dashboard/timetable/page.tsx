import Link from "next/link";

export default function TimetablePage() {
  const defaultTimetable = [
    { day: "Monday", slots: ["3:00 PM - History", "4:30 PM - English", "6:00 PM - Political Science"] },
    { day: "Tuesday", slots: ["3:00 PM - Hindi", "4:30 PM - Environmental Studies", "6:00 PM - History"] },
    { day: "Wednesday", slots: ["3:00 PM - Political Science", "4:30 PM - English", "6:00 PM - Hindi"] },
    { day: "Thursday", slots: ["3:00 PM - History", "4:30 PM - Environmental Studies", "6:00 PM - Political Science"] },
    { day: "Friday", slots: ["3:00 PM - English", "4:30 PM - Hindi", "6:00 PM - Library Reading Room"] },
    { day: "Saturday", slots: ["3:00 PM - Weekly Review Seminar", "4:30 PM - Self Study Desk Support"] },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass rounded-2xl p-6 border border-border">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="font-heading text-xl font-bold text-foreground">Timetable & Classes</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Your standard evening shift timetable schedule</p>
          </div>
          <Link
            href="/downloads?category=timetable"
            className="px-3.5 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-xl hover:bg-primary/20 transition-colors inline-flex items-center gap-1.5"
          >
            <span>📥</span> Download Timetable PDF
          </Link>
        </div>

        <div className="space-y-4">
          {defaultTimetable.map((dayPlan) => (
            <div key={dayPlan.day} className="p-4 rounded-xl bg-muted/60 border border-border">
              <h3 className="font-heading font-semibold text-foreground text-sm border-b border-border pb-1.5 mb-3 flex items-center gap-2">
                <span>📅</span> {dayPlan.day}
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {dayPlan.slots.map((slot, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-card border border-border text-center">
                    <p className="text-xs font-medium text-foreground">{slot.split(" - ")[1]}</p>
                    <span className="text-[10px] text-muted-foreground mt-0.5 block">{slot.split(" - ")[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
