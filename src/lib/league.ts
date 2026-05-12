import type { LeagueKey } from "@/types";

export interface LeagueInfo {
  key: LeagueKey;
  name: string;
  emoji: string;
  color: string;
  range: [number, number];
  fa: string;
  hint: string;
}

export const LEAGUES: LeagueInfo[] = [
  { key: "bronze", name: "Bronze", emoji: "🥉", color: "#CD7F32", range: [0, 7], fa: "برنز", hint: "تازه شروع کردی" },
  { key: "silver", name: "Silver", emoji: "🥈", color: "#A8A9AD", range: [8, 21], fa: "نقره", hint: "داری پیشرفت می‌کنی" },
  { key: "gold", name: "Gold", emoji: "🥇", color: "#C9A227", range: [22, 45], fa: "طلا", hint: "عضو وفادار" },
  { key: "diamond", name: "Diamond", emoji: "💎", color: "#A8D8EA", range: [46, 90], fa: "الماس", hint: "نخبه باشگاه" },
];

export function leagueFor(daysCompleted: number): LeagueInfo {
  for (const l of LEAGUES) {
    if (daysCompleted >= l.range[0] && daysCompleted <= l.range[1]) return l;
  }
  return daysCompleted > 90 ? LEAGUES[3] : LEAGUES[0];
}
