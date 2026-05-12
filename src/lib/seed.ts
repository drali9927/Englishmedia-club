import type { DailyContent } from "@/types";

export const DAY_1_THEMES = {
  morning: { theme: "Daily Routines & Getting Around", theme_tag: "Everyday Life" },
  midday: { theme: "Quick Phrases — Everyday Talk", theme_tag: "Conversation" },
  evening: { theme: "Wrap Up Your Day", theme_tag: "Everyday Life" },
};

export const SEED_DAILY_CONTENT: Omit<DailyContent, "id" | "created_at">[] = [
  {
    day_number: 1,
    session: "morning",
    type: "vocab",
    theme: DAY_1_THEMES.morning.theme,
    theme_tag: DAY_1_THEMES.morning.theme_tag,
    audio_url: null,
    items: [
      { word: "grab", ipa: "/græb/", fa: "برداشتن سریع · گرفتن", example: "Let me grab my keys and I'll meet you downstairs." },
      { word: "skip", ipa: "/skɪp/", fa: "رد کردن · نادیده گرفتن", example: "I usually skip breakfast when I'm running late." },
      { word: "rush", ipa: "/rʌʃ/", fa: "عجله کردن · شتاب", example: "Don't rush — we still have twenty minutes." },
      { word: "barely", ipa: "/ˈbeərli/", fa: "به زحمت · تقریباً نه", example: "I barely slept last night — I have so much on my mind." },
      { word: "figure out", ipa: "/ˈfɪɡər aʊt/", fa: "فهمیدن · پیدا کردن راه‌حل", example: "I need to figure out my schedule for next week." },
    ],
  },
  {
    day_number: 1,
    session: "midday",
    type: "phrases",
    theme: DAY_1_THEMES.midday.theme,
    theme_tag: DAY_1_THEMES.midday.theme_tag,
    audio_url: null,
    items: [
      { word: "I'm running a bit late.", fa: "دارم کمی دیر می‌کنم.", example: "When you're not on time and need to let someone know." },
      { word: "Can you give me a hand?", fa: "می‌تونی کمکم کنی؟", example: "Casual way to ask for help — not formal at all." },
      { word: "I'll be there in five.", fa: "پنج دقیقه دیگه اونجام.", example: "Telling someone you're close — very natural and common." },
      { word: "It completely slipped my mind.", fa: "کاملاً از ذهنم رفت.", example: "When you forgot something — a friendly, honest excuse." },
      { word: "Let's get going.", fa: "بزن بریم · بریم دیگه.", example: "When it's time to leave — relaxed and natural." },
    ],
  },
  {
    day_number: 1,
    session: "evening",
    type: "vocab",
    theme: DAY_1_THEMES.evening.theme,
    theme_tag: DAY_1_THEMES.evening.theme_tag,
    audio_url: null,
    items: [
      { word: "handle", ipa: "/ˈhændl/", fa: "کنار آمدن با · مدیریت کردن", example: "Don't worry about it — I can handle it." },
      { word: "remind", ipa: "/rɪˈmaɪnd/", fa: "یادآوری کردن", example: "Remind me to call her after dinner." },
      { word: "wrap up", ipa: "/ræp ʌp/", fa: "تموم کردن · جمع‌بندی", example: "Let's wrap up for today and continue tomorrow." },
      { word: "check in", ipa: "/tʃek ɪn/", fa: "سر زدن · اطلاع دادن از حال", example: "I'll check in with you later to see how things went." },
      { word: "catch up", ipa: "/kæʧ ʌp/", fa: "جبران کردن · به‌روز شدن", example: "We really need to catch up — it's been months!" },
    ],
  },
];

export const SEED_ADMIN = {
  email: "admin@englishmedia.club",
  password: "admin123",
  full_name: "Admin",
  phone: "+989000000000",
};

export const SEED_MEMBER = {
  email: "member@englishmedia.club",
  password: "member123",
  full_name: "علی رضایی",
  phone: "+989120000000",
};
