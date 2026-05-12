import type { Profile, SessionCompletion } from "@/types";
import { leagueFor } from "@/lib/league";
import { PERSIAN_WEEK_LABELS, dayOfWeekIndex } from "@/lib/format";

const fa = "Vazirmatn, system-ui, sans-serif";

function weekStatus(completions: SessionCompletion[]): boolean[] {
  // For each day-of-week in the current Persian week (starting Saturday),
  // a day is "completed" if there are 3 session completions on that calendar day.
  const today = new Date();
  const todayIdx = dayOfWeekIndex(today);
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - todayIdx);
  const days: boolean[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    const count = completions.filter((c) => c.completed_at.slice(0, 10) === key).length;
    days.push(count >= 3);
  }
  return days;
}

export function StreakBar({
  profile,
  completions,
}: {
  profile: Profile;
  completions: SessionCompletion[];
}) {
  const league = leagueFor(profile.days_completed);
  const week = weekStatus(completions);
  const todayIdx = dayOfWeekIndex(new Date());

  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-border bg-border md:grid-cols-3">
      {/* Streak */}
      <div className="flex items-center gap-4 bg-surface px-5 py-5">
        <div className="text-[28px]">🔥</div>
        <div>
          <div className="font-display text-[22px] font-bold text-gold leading-none">
            {profile.streak}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-textmuted">
            STREAK
          </div>
        </div>
      </div>

      {/* Week dots */}
      <div className="bg-surface px-5 py-5">
        <div
          className="mb-3 text-[10px] uppercase tracking-[0.18em] text-textmuted"
          style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
        >
          این هفته
        </div>
        <div className="flex items-end justify-between gap-1">
          {PERSIAN_WEEK_LABELS.map((label, i) => {
            const done = week[i];
            const isToday = i === todayIdx;
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className={`grid h-7 w-7 place-items-center rounded-full border ${
                    done
                      ? "bg-gold border-gold text-black"
                      : "bg-[#1A1A1A] border-border text-textmuted"
                  } ${isToday && !done ? "ring-1 ring-golddim" : ""}`}
                >
                  {done ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M5 12l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </div>
                <div className="text-[10px] text-textmuted" style={{ fontFamily: fa }}>
                  {label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* League */}
      <div className="flex items-center gap-4 bg-surface px-5 py-5">
        <div className="text-[28px]">{league.emoji}</div>
        <div>
          <div className="font-display text-[16px]" style={{ color: league.color }}>
            {league.name}
          </div>
          <div
            className="mt-0.5 text-[12px] text-textmuted"
            style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
          >
            {league.hint}
          </div>
        </div>
      </div>
    </div>
  );
}
