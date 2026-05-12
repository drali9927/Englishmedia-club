import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth";
import {
  completeSession,
  getContent,
  getContentForDay,
  hasCompletion,
  listCompletionsForUser,
  subscribe,
} from "@/lib/db";
import type { DailyContent, Session } from "@/types";
import { leagueFor } from "@/lib/league";
import { ProgressRing } from "@/components/dashboard/ProgressRing";
import { StreakBar } from "@/components/dashboard/StreakBar";
import { AudioPlayer } from "@/components/dashboard/AudioPlayer";
import { ContentCard } from "@/components/dashboard/ContentCard";
import { useToast } from "@/lib/toast";

const fa = "Vazirmatn, system-ui, sans-serif";

const SESSION_META: Record<
  Session,
  { emoji: string; titleEn: string; subEn: string; titleFa: string }
> = {
  morning: { emoji: "☀️", titleEn: "Morning", subEn: "5 Words", titleFa: "صبح" },
  midday: { emoji: "⚡", titleEn: "Midday", subEn: "5 Phrases", titleFa: "ظهر" },
  evening: { emoji: "🌙", titleEn: "Evening", subEn: "5 Words", titleFa: "شب" },
};

function DashboardNavbar() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  if (!profile) return null;
  const league = leagueFor(profile.days_completed);
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/dashboard">
          <Logo />
        </Link>
        <div className="flex items-center gap-4 text-[13px]">
          <div className="hidden items-center gap-2 sm:flex">
            <span>🔥</span>
            <span className="text-gold">{profile.streak}</span>
            <span className="text-textmuted text-[11px]" style={{ fontFamily: fa }}>
              day streak
            </span>
          </div>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <div className="hidden items-center gap-2 sm:flex">
            <span>{league.emoji}</span>
            <span style={{ color: league.color }}>{league.name}</span>
          </div>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <button
            onClick={() => {
              logout();
              navigate("/", { replace: true });
            }}
            className="rounded-md border border-border bg-surface px-3 py-1.5 text-[12px] text-textmuted transition hover:text-textprimary"
            style={{ fontFamily: fa }}
          >
            خروج
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Dashboard() {
  const { profile, refresh } = useAuth();
  const toast = useToast();
  const [, force] = useState(0);

  useEffect(() => {
    return subscribe(() => force((n) => n + 1));
  }, []);

  const day = profile?.current_day ?? 1;

  const contents = useMemo<DailyContent[]>(() => getContentForDay(day), [day, profile?.id]);
  const morning = contents.find((c) => c.session === "morning");
  const midday = contents.find((c) => c.session === "midday");
  const evening = contents.find((c) => c.session === "evening");

  const completions = useMemo(
    () => (profile ? listCompletionsForUser(profile.id) : []),
    [profile?.id, profile?.days_completed, profile?.streak],
  );

  const [active, setActive] = useState<Session>("morning");

  const completedToday: Record<Session, boolean> = profile
    ? {
        morning: hasCompletion(profile.id, day, "morning"),
        midday: hasCompletion(profile.id, day, "midday"),
        evening: hasCompletion(profile.id, day, "evening"),
      }
    : { morning: false, midday: false, evening: false };

  const allDone =
    completedToday.morning && completedToday.midday && completedToday.evening;

  function onComplete(session: Session) {
    if (!profile) return;
    completeSession(profile.id, day, session);
    toast("success", "این جلسه ذخیره شد ✓");
    refresh();
  }

  if (!profile) return null;

  const activeContent = getContent(day, active);
  const heroContent = morning ?? midday ?? evening;

  return (
    <div className="min-h-screen bg-bg">
      <DashboardNavbar />
      <main className="mx-auto max-w-4xl px-5 py-8">
        {/* Day Header */}
        <section className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <div
              className="text-[11px] uppercase tracking-[0.22em] text-golddim"
              style={{ fontFamily: "DM Sans" }}
            >
              DAY {day} / 90
            </div>
            <h1 className="mt-2 font-display text-[22px] text-textprimary">
              {heroContent?.theme ?? "محتوای این روز در حال آماده‌سازیه"}
            </h1>
            {heroContent?.theme_tag && (
              <span className="mt-3 inline-flex items-center rounded-full border border-golddim/40 bg-surface px-2.5 py-1 text-[11px] text-gold">
                {heroContent.theme_tag}
              </span>
            )}
          </div>
          <ProgressRing current={day} />
        </section>

        {/* Streak Bar */}
        <section className="mt-7">
          <StreakBar profile={profile} completions={completions} />
        </section>

        {/* Tabs */}
        <section className="mt-7 grid grid-cols-3 gap-2">
          {(["morning", "midday", "evening"] as Session[]).map((s) => {
            const isActive = active === s;
            const done = completedToday[s];
            const meta = SESSION_META[s];
            const baseClasses =
              "flex w-full flex-col items-center gap-1 rounded-lg border px-3 py-3 text-[13px] transition";
            const stateClasses = isActive
              ? "bg-gold border-gold text-black font-semibold"
              : done
                ? "bg-successbg border-successborder text-success"
                : "bg-surface border-border text-textmuted hover:text-textprimary";
            return (
              <button
                key={s}
                onClick={() => setActive(s)}
                className={`${baseClasses} ${stateClasses}`}
              >
                <span className="text-[18px]">
                  {!isActive && done ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M5 12l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    meta.emoji
                  )}
                </span>
                <span>{meta.titleEn}</span>
                <span className={`text-[11px] ${isActive ? "text-black/70" : "text-textmuted"}`}>
                  {meta.subEn}
                </span>
              </button>
            );
          })}
        </section>

        {/* Session content */}
        <section className="mt-7 space-y-5">
          <AudioPlayer
            url={activeContent?.audio_url ?? null}
            label={`${SESSION_META[active].titleEn} Session — Day ${day} Audio`}
          />

          {!activeContent ? (
            <div
              className="rounded-lg border border-border bg-surface px-4 py-10 text-center text-[13px] text-textmuted"
              style={{ fontFamily: fa, direction: "rtl" }}
            >
              محتوای این روز در حال آماده‌سازیه
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {activeContent.items.map((it, i) => (
                <ContentCard key={i} item={it} index={i} type={activeContent.type} />
              ))}
            </div>
          )}

          {activeContent && !completedToday[active] && (
            <button
              onClick={() => onComplete(active)}
              className="gold-gradient-btn w-full rounded-md px-4 py-3 text-[14px] font-semibold"
              style={{ fontFamily: fa }}
            >
              ✓ این جلسه رو تموم کردم
            </button>
          )}
        </section>

        {allDone && (
          <section className="mt-7 rounded-xl border border-successborder bg-successbg px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-[22px]">🎉</span>
              <div>
                <div className="font-semibold text-success" style={{ fontFamily: fa }}>
                  Day {day} کامل شد!
                </div>
                <div className="mt-0.5 text-[12px] text-success/80" style={{ fontFamily: fa, direction: "rtl" }}>
                  فردا Day {day + 1} باز میشه · استریکت ادامه داره 🔥
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
