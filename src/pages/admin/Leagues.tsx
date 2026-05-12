import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/admin/AdminUI";
import { listAllCompletions, listProfiles } from "@/lib/db";
import { LEAGUES, leagueFor } from "@/lib/league";

const fa = "Vazirmatn, system-ui, sans-serif";

export default function Leagues() {
  const profiles = listProfiles().filter((p) => p.role === "member");
  const completions = listAllCompletions();

  const rows = useMemo(() => {
    return LEAGUES.map((l) => {
      const members = profiles.filter((p) => leagueFor(p.days_completed).key === l.key);
      const avgStreak =
        members.length === 0
          ? 0
          : Math.round((members.reduce((a, m) => a + m.streak, 0) / members.length) * 10) / 10;
      const todayKey = new Date().toISOString().slice(0, 10);
      const todayCompletions = completions.filter(
        (c) =>
          c.completed_at.slice(0, 10) === todayKey &&
          members.some((m) => m.id === c.user_id),
      ).length;
      const completionRate =
        members.length === 0 ? 0 : Math.round((todayCompletions / (members.length * 3)) * 100);
      return {
        ...l,
        members: members.length,
        avgStreak,
        completionRate,
      };
    });
  }, [profiles, completions]);

  return (
    <div>
      <PageHeader title="لیگ‌ها" subtitle="آمار لیگ‌های باشگاه" />

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <table className="min-w-full text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] uppercase tracking-[0.16em] text-textmuted">
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>لیگ</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>تعداد اعضا</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>میانگین استریک</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>نرخ تکمیل روزانه</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b border-border last:border-0">
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-2" style={{ color: r.color }}>
                    <span className="text-[18px]">{r.emoji}</span>
                    <span className="font-display text-[15px]">{r.name}</span>
                  </span>
                </td>
                <td className="px-4 py-3">{r.members}</td>
                <td className="px-4 py-3">{r.avgStreak}</td>
                <td className="px-4 py-3">{r.completionRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-surface p-5">
        <h3 className="mb-4 font-display text-[16px]" style={{ fontFamily: fa }}>
          توزیع اعضا در لیگ‌ها
        </h3>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} margin={{ left: -10, right: 10, top: 5, bottom: 0 }}>
              <CartesianGrid stroke="#1E1E1E" strokeDasharray="2 4" />
              <XAxis dataKey="name" stroke="#555" tick={{ fontSize: 11 }} />
              <YAxis stroke="#555" tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: "#0D0D0D",
                  border: "1px solid #1E1E1E",
                  fontSize: 12,
                }}
                labelStyle={{ color: "#F0F0F0" }}
              />
              <Bar dataKey="members">
                {rows.map((r) => (
                  <Cell key={r.key} fill={r.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
