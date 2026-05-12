import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader, StatCard } from "@/components/admin/AdminUI";
import { listAllCompletions, listProfiles } from "@/lib/db";

const fa = "Vazirmatn, system-ui, sans-serif";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function Overview() {
  const profiles = listProfiles().filter((p) => p.role === "member");
  const completions = listAllCompletions();
  const today = todayISO();

  const totalMembers = profiles.length;
  const activeToday = profiles.filter((p) => p.last_active === today).length;
  const avgStreak =
    profiles.length === 0
      ? 0
      : Math.round((profiles.reduce((a, p) => a + p.streak, 0) / profiles.length) * 10) / 10;
  const completionsToday = completions.filter((c) => c.completed_at.slice(0, 10) === today).length;

  const newPerDay = useMemo(() => {
    const days: { date: string; count: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const count = profiles.filter((p) => p.joined_at.slice(0, 10) === key).length;
      days.push({ date: key.slice(5), count });
    }
    return days;
  }, [profiles]);

  const completionsByDay = useMemo(() => {
    const out: { day: string; count: number }[] = [];
    for (let d = 1; d <= 30; d++) {
      out.push({
        day: `D${d}`,
        count: completions.filter((c) => c.day_number === d).length,
      });
    }
    return out;
  }, [completions]);

  return (
    <div>
      <PageHeader title="داشبورد" subtitle="نمای کلی باشگاه" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="کل اعضا" value={totalMembers} />
        <StatCard label="فعال امروز" value={activeToday} />
        <StatCard label="میانگین استریک" value={avgStreak} />
        <StatCard label="تکمیل‌های امروز" value={completionsToday} />
      </div>

      <div className="mt-8 grid gap-5 xl:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-[16px]" style={{ fontFamily: fa }}>
              اعضای جدید — ۳۰ روز اخیر
            </h3>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={newPerDay} margin={{ left: -10, right: 10, top: 5, bottom: 0 }}>
                <CartesianGrid stroke="#1E1E1E" strokeDasharray="2 4" />
                <XAxis dataKey="date" stroke="#555" tick={{ fontSize: 10 }} />
                <YAxis stroke="#555" tick={{ fontSize: 10 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "#0D0D0D",
                    border: "1px solid #1E1E1E",
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "#F0F0F0" }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#C9A227"
                  strokeWidth={2}
                  dot={{ fill: "#C9A227", r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-[16px]" style={{ fontFamily: fa }}>
              تکمیل‌ها بر اساس روز برنامه
            </h3>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={completionsByDay} margin={{ left: -10, right: 10, top: 5, bottom: 0 }}>
                <CartesianGrid stroke="#1E1E1E" strokeDasharray="2 4" />
                <XAxis dataKey="day" stroke="#555" tick={{ fontSize: 10 }} interval={2} />
                <YAxis stroke="#555" tick={{ fontSize: 10 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "#0D0D0D",
                    border: "1px solid #1E1E1E",
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "#F0F0F0" }}
                />
                <Bar dataKey="count" fill="#C9A227" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
