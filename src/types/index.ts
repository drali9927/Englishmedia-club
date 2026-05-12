export type UUID = string;
export type Session = "morning" | "midday" | "evening";
export type ContentType = "vocab" | "phrases";
export type Role = "member" | "admin";
export type LeagueKey = "bronze" | "silver" | "gold" | "diamond";

export interface Profile {
  id: number;
  auth_user_id: string;
  full_name: string;
  phone: string;
  email: string;
  role: Role;
  joined_at: string;
  current_day: number;
  streak: number;
  longest_streak: number;
  days_completed: number;
  last_active: string | null;
  disabled?: boolean;
}

export interface ContentItem {
  word: string;
  ipa?: string;
  fa: string;
  example: string;
}

export interface DailyContent {
  id: number;
  day_number: number;
  session: Session;
  type: ContentType;
  theme: string;
  theme_tag: string;
  items: ContentItem[];
  audio_url: string | null;
  created_at: string;
}

export interface SessionCompletion {
  id: number;
  user_id: number;
  day_number: number;
  session: Session;
  completed_at: string;
}

export interface AudioFile {
  id: number;
  day_number: number;
  session: Session;
  file_url: string;
  file_name: string;
  uploaded_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
  password: string;
}

export interface DB {
  profiles: Profile[];
  daily_content: DailyContent[];
  session_completions: SessionCompletion[];
  audio_files: AudioFile[];
  auth_users: AuthUser[];
  meta: { seeded: boolean; nextId: { [k: string]: number } };
}
