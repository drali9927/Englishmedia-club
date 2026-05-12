import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";

const fa = "Vazirmatn, system-ui, sans-serif";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all ${
        scrolled ? "border-border bg-bg/70 backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <Link
          to="/login"
          className="gold-gradient-btn rounded-md px-4 py-2 text-[13px] font-semibold"
          style={{ fontFamily: fa }}
        >
          ورود به باشگاه
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(600px 320px at 50% 0%, rgba(201,162,39,0.18), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-5 py-20 text-center md:py-28">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-[11px] text-textmuted">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span style={{ letterSpacing: "0.18em" }}>VIP CHANNEL · AUDIO PROGRAM</span>
        </div>
        <h1 className="font-display text-[40px] leading-[1.08] md:text-[52px]">
          <span className="text-textprimary">Speak Real English,</span>
          <br />
          <span className="gold-shimmer italic">Every Single Day.</span>
        </h1>
        <p
          className="mx-auto mt-7 max-w-2xl text-[15px] leading-[2.1] text-textprimary/80"
          style={{ fontFamily: fa, direction: "rtl", textAlign: "center" }}
        >
          ۹۰ روز برنامه مکالمه انگلیسی برای فارسی‌زبان‌ها. هر روز ۳ جلسه — صبح، ظهر، شب —
          با فایل صوتی و توضیحات کامل.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          {[
            { v: "۹۰", l: "روز" },
            { v: "۲۷۰", l: "جلسه" },
            { v: "+۱,۳۵۰", l: "لغت و جمله" },
          ].map((s) => (
            <div
              key={s.l}
              className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2"
              style={{ fontFamily: fa }}
            >
              <span className="font-display text-base text-gold">{s.v}</span>
              <span className="text-[12px] text-textmuted">{s.l}</span>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/login"
            className="gold-gradient-btn inline-flex animate-float items-center justify-center rounded-md px-7 py-3 text-[14px] font-semibold shadow-goldglow"
            style={{ fontFamily: fa }}
          >
            شروع کن — Day 1 رایگانه
          </Link>
        </div>
      </div>
    </section>
  );
}

function PreviewCard() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <div className="rounded-xl border border-border bg-surface p-6 shadow-goldglowsoft md:p-8">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="text-[11px] uppercase tracking-[0.18em] text-textmuted">
              Day 1 Preview
            </div>
            <span className="inline-flex items-center rounded-full border border-golddim/40 px-2.5 py-1 text-[11px] text-gold">
              Daily Routines
            </span>
          </div>

          {/* Fake audio player */}
          <div className="mt-5 flex items-center gap-4 rounded-lg border border-border bg-bg p-3">
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-gold text-gold"
              aria-label="play"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <div className="flex-1">
              <div className="text-[12px] text-textmuted">Morning Session — Day 1 Audio</div>
              <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-border">
                <div className="h-full w-[18%] bg-gold" />
              </div>
            </div>
            <div className="font-mono text-[11px] text-textmuted">0:00 / 4:32</div>
          </div>

          {/* Unlocked word */}
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="relative rounded-lg border border-border bg-bg p-4 pl-5">
              <span
                className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                style={{ background: "linear-gradient(180deg,#C9A227,#8B6914)" }}
              />
              <div className="absolute right-3 top-2 font-mono text-[10px] text-textmuted/70">
                01
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[18px] text-textprimary">grab</span>
                <span className="font-mono text-[11px] text-textmuted">/græb/</span>
              </div>
              <div
                className="mt-1 text-[13px] text-goldsoft"
                style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
              >
                برداشتن سریع · گرفتن
              </div>
              <div className="mt-3 border-t border-border pt-2 text-[12.5px] italic text-textfaint">
                ❝ Let me grab my keys and I'll meet you downstairs.
              </div>
            </div>

            {[2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="relative grid h-[120px] place-items-center rounded-lg border border-border bg-bg/60 text-textmuted"
              >
                <div className="absolute right-3 top-2 font-mono text-[10px] text-textmuted/70">
                  0{i}
                </div>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="5" y="11" width="14" height="9" rx="1.5" />
                  <path d="M8 11V8a4 4 0 1 1 8 0v3" />
                </svg>
              </div>
            ))}
          </div>

          <p
            className="mt-5 text-center text-[13px] text-textmuted"
            style={{ fontFamily: fa, direction: "rtl" }}
          >
            عضو شو تا همه ۵ لغت باز بشه
          </p>
        </div>
      </div>
    </section>
  );
}

function WhyClub() {
  const items = [
    { e: "🎙", t: "صوتی + متنی", d: "هر جلسه یک فایل صوتی + توضیحات کامل متنی" },
    { e: "🔥", t: "استریک روزانه", d: "هر روز بیا، streak بساز، انگیزه‌ات رو حفظ کن" },
    { e: "🏆", t: "لیگ باشگاه", d: "از Bronze تا Diamond — بر اساس حضور مستمر" },
    { e: "🔒", t: "محتوای قفل‌شده", d: "هر روز یک محتوا باز میشه — ۹۰ روز پشت هم" },
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="text-center font-display text-[28px] md:text-[34px]">Why Club?</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((it) => (
            <div
              key={it.t}
              className="group rounded-xl border border-border bg-surface p-6 transition hover:border-borderwarm"
            >
              <div className="text-[22px]">{it.e}</div>
              <h3
                className="mt-3 text-[16px] font-semibold text-textprimary"
                style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
              >
                {it.t}
              </h3>
              <p
                className="mt-2 text-[13px] leading-[2] text-textmuted"
                style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
              >
                {it.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeagueSection() {
  const leagues = [
    { e: "🥉", n: "Bronze", r: "روز ۱–۷", c: "#CD7F32" },
    { e: "🥈", n: "Silver", r: "روز ۸–۲۱", c: "#A8A9AD" },
    { e: "🥇", n: "Gold", r: "روز ۲۲–۴۵", c: "#C9A227" },
    { e: "💎", n: "Diamond", r: "روز ۴۶–۹۰", c: "#A8D8EA" },
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-5xl px-5 py-20 text-center">
        <h2
          className="font-display text-[28px] md:text-[34px]"
          style={{ fontFamily: fa, direction: "rtl" }}
        >
          لیگ باشگاه
        </h2>
        <p
          className="mt-2 text-[13px] text-textmuted"
          style={{ fontFamily: fa, direction: "rtl" }}
        >
          هر چقدر بیشتر حضور داشته باشی، لیگ بالاتری داری
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {leagues.map((l, i) => (
            <div
              key={l.n}
              className="rounded-xl border border-border bg-surface p-6 text-center animate-float"
              style={{ animationDelay: `${i * 0.25}s` }}
            >
              <div className="text-[32px]">{l.e}</div>
              <div
                className="mt-3 font-display text-[18px]"
                style={{ color: l.c }}
              >
                {l.n}
              </div>
              <div
                className="mt-1 text-[12px] text-textmuted"
                style={{ fontFamily: fa, direction: "rtl" }}
              >
                {l.r}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBottom() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h2
          className="font-display text-[30px] md:text-[36px]"
          style={{ fontFamily: fa, direction: "rtl" }}
        >
          آماده‌ای شروع کنی؟
        </h2>
        <p
          className="mx-auto mt-4 max-w-md text-[14px] leading-[2] text-textmuted"
          style={{ fontFamily: fa, direction: "rtl" }}
        >
          Day 1 رایگانه. از همین لحظه شروع کن.
        </p>
        <div className="mt-9">
          <Link
            to="/login"
            className="gold-gradient-btn inline-flex animate-float items-center justify-center rounded-md px-7 py-3 text-[14px] font-semibold shadow-goldglow"
            style={{ fontFamily: fa }}
          >
            شروع کن — Day 1 رایگانه
          </Link>
        </div>
      </div>
      <footer className="border-t border-border py-8 text-center text-[11px] text-textmuted">
        © English Media Club — {new Date().getFullYear()}
      </footer>
    </section>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <PreviewCard />
      <WhyClub />
      <LeagueSection />
      <CtaBottom />
    </div>
  );
}
