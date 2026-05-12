import type {
  DB,
  Profile,
  DailyContent,
  SessionCompletion,
  AudioFile,
  AuthUser,
  Session,
} from "@/types";
import { SEED_ADMIN, SEED_DAILY_CONTENT, SEED_MEMBER } from "./seed";

const STORAGE_KEY = "emc:db:v1";

function emptyDB(): DB {
  return {
    profiles: [],
    daily_content: [],
    session_completions: [],
    audio_files: [],
    auth_users: [],
    meta: {
      seeded: false,
      nextId: {
        profiles: 1,
        daily_content: 1,
        session_completions: 1,
        audio_files: 1,
      },
    },
  };
}

function load(): DB {
  if (typeof window === "undefined") return emptyDB();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyDB();
    return JSON.parse(raw) as DB;
  } catch {
    return emptyDB();
  }
}

function save(db: DB) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

const listeners = new Set<() => void>();
export function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
function notify() {
  listeners.forEach((l) => l());
}

let cache: DB | null = null;
function getDB(): DB {
  if (!cache) cache = load();
  return cache;
}
function commit() {
  if (!cache) return;
  save(cache);
  notify();
}

function nextId(table: keyof DB["meta"]["nextId"]) {
  const db = getDB();
  const id = db.meta.nextId[table];
  db.meta.nextId[table] = id + 1;
  return id;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function nowISO(): string {
  return new Date().toISOString();
}

function uid(): string {
  return "u_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function ensureSeeded() {
  const db = getDB();
  if (db.meta.seeded) return;

  const adminAuthId = uid();
  const memberAuthId = uid();

  db.auth_users.push(
    { id: adminAuthId, email: SEED_ADMIN.email, password: SEED_ADMIN.password },
    { id: memberAuthId, email: SEED_MEMBER.email, password: SEED_MEMBER.password },
  );

  db.profiles.push({
    id: nextId("profiles"),
    auth_user_id: adminAuthId,
    full_name: SEED_ADMIN.full_name,
    phone: SEED_ADMIN.phone,
    email: SEED_ADMIN.email,
    role: "admin",
    joined_at: nowISO(),
    current_day: 1,
    streak: 0,
    longest_streak: 0,
    days_completed: 0,
    last_active: null,
  });

  db.profiles.push({
    id: nextId("profiles"),
    auth_user_id: memberAuthId,
    full_name: SEED_MEMBER.full_name,
    phone: SEED_MEMBER.phone,
    email: SEED_MEMBER.email,
    role: "member",
    joined_at: nowISO(),
    current_day: 1,
    streak: 0,
    longest_streak: 0,
    days_completed: 0,
    last_active: null,
  });

  // Seed a handful of demo members across different leagues for the admin views.
  const demo: Array<Partial<Profile>> = [
    { full_name: "Sara Karimi", phone: "+989121111111", days_completed: 3, current_day: 4, streak: 3 },
    { full_name: "Reza Tehrani", phone: "+989122222222", days_completed: 12, current_day: 13, streak: 6 },
    { full_name: "Niloofar Ahmadi", phone: "+989123333333", days_completed: 28, current_day: 29, streak: 14 },
    { full_name: "Kian Mostafavi", phone: "+989124444444", days_completed: 55, current_day: 56, streak: 22 },
    { full_name: "Mahsa Pourali", phone: "+989125555555", days_completed: 1, current_day: 2, streak: 1 },
  ];
  for (const m of demo) {
    const authId = uid();
    db.auth_users.push({ id: authId, email: `${m.full_name!.replace(/\s+/g, "").toLowerCase()}@demo.club`, password: "demo123" });
    db.profiles.push({
      id: nextId("profiles"),
      auth_user_id: authId,
      full_name: m.full_name!,
      phone: m.phone!,
      email: `${m.full_name!.replace(/\s+/g, "").toLowerCase()}@demo.club`,
      role: "member",
      joined_at: new Date(Date.now() - Math.floor(Math.random() * 60) * 86400000).toISOString(),
      current_day: m.current_day!,
      streak: m.streak!,
      longest_streak: m.streak!,
      days_completed: m.days_completed!,
      last_active: todayISO(),
    });
  }

  for (const c of SEED_DAILY_CONTENT) {
    db.daily_content.push({
      ...c,
      id: nextId("daily_content"),
      created_at: nowISO(),
    });
  }

  db.meta.seeded = true;
  commit();
}

// Profiles
export function listProfiles(): Profile[] {
  return getDB().profiles.slice();
}
export function getProfileById(id: number): Profile | undefined {
  return getDB().profiles.find((p) => p.id === id);
}
export function getProfileByAuthId(authId: string): Profile | undefined {
  return getDB().profiles.find((p) => p.auth_user_id === authId);
}
export function updateProfile(id: number, patch: Partial<Profile>) {
  const db = getDB();
  const idx = db.profiles.findIndex((p) => p.id === id);
  if (idx === -1) return;
  db.profiles[idx] = { ...db.profiles[idx], ...patch };
  commit();
}
export function createMember(input: {
  full_name: string;
  phone: string;
  email: string;
  password: string;
}): Profile {
  const db = getDB();
  const authId = uid();
  db.auth_users.push({ id: authId, email: input.email, password: input.password });
  const profile: Profile = {
    id: nextId("profiles"),
    auth_user_id: authId,
    full_name: input.full_name,
    phone: input.phone,
    email: input.email,
    role: "member",
    joined_at: nowISO(),
    current_day: 1,
    streak: 0,
    longest_streak: 0,
    days_completed: 0,
    last_active: null,
  };
  db.profiles.push(profile);
  commit();
  return profile;
}

// Auth
export function authLogin(email: string, password: string): { authId: string } | null {
  const db = getDB();
  const u = db.auth_users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!u) return null;
  return { authId: u.id };
}

// Daily content
export function getContentForDay(day: number): DailyContent[] {
  return getDB().daily_content.filter((c) => c.day_number === day);
}
export function getContent(day: number, session: Session): DailyContent | undefined {
  return getDB().daily_content.find((c) => c.day_number === day && c.session === session);
}
export function upsertContent(input: Omit<DailyContent, "id" | "created_at"> & { id?: number }): DailyContent {
  const db = getDB();
  const existing = db.daily_content.find(
    (c) => c.day_number === input.day_number && c.session === input.session,
  );
  if (existing) {
    Object.assign(existing, input);
    commit();
    return existing;
  }
  const row: DailyContent = {
    ...input,
    id: nextId("daily_content"),
    created_at: nowISO(),
  };
  db.daily_content.push(row);
  commit();
  return row;
}
export function listAllContent(): DailyContent[] {
  return getDB().daily_content.slice();
}

// Session completions
export function listCompletionsForUser(userId: number, day?: number): SessionCompletion[] {
  return getDB().session_completions.filter(
    (c) => c.user_id === userId && (day == null || c.day_number === day),
  );
}
export function hasCompletion(userId: number, day: number, session: Session): boolean {
  return getDB().session_completions.some(
    (c) => c.user_id === userId && c.day_number === day && c.session === session,
  );
}
export function listAllCompletions(): SessionCompletion[] {
  return getDB().session_completions.slice();
}

export function completeSession(userId: number, day: number, session: Session) {
  const db = getDB();
  if (hasCompletion(userId, day, session)) return;
  db.session_completions.push({
    id: nextId("session_completions"),
    user_id: userId,
    day_number: day,
    session,
    completed_at: nowISO(),
  });

  const todays = db.session_completions.filter(
    (c) => c.user_id === userId && c.day_number === day,
  );
  if (todays.length === 3) {
    const profile = db.profiles.find((p) => p.id === userId);
    if (profile) {
      const today = todayISO();
      let streak = profile.streak;
      if (profile.last_active === today) {
        // already updated today
      } else if (profile.last_active) {
        const last = new Date(profile.last_active);
        const now = new Date(today);
        const diff = Math.round((now.getTime() - last.getTime()) / 86400000);
        if (diff === 1) streak = streak + 1;
        else if (diff > 1) streak = 1;
      } else {
        streak = 1;
      }
      profile.streak = streak;
      profile.last_active = today;
      profile.days_completed = profile.days_completed + 1;
      profile.current_day = profile.current_day + 1;
      if (streak > profile.longest_streak) profile.longest_streak = streak;
    }
  }
  commit();
}

// Audio files
export function listAudioFiles(): AudioFile[] {
  return getDB().audio_files.slice();
}
export function addAudioFile(input: { day_number: number; session: Session; file_url: string; file_name: string }): AudioFile {
  const db = getDB();
  const row: AudioFile = {
    id: nextId("audio_files"),
    ...input,
    uploaded_at: nowISO(),
  };
  db.audio_files.push(row);
  const c = db.daily_content.find((x) => x.day_number === input.day_number && x.session === input.session);
  if (c) c.audio_url = input.file_url;
  commit();
  return row;
}
export function deleteAudioFile(id: number) {
  const db = getDB();
  const row = db.audio_files.find((a) => a.id === id);
  if (!row) return;
  db.audio_files = db.audio_files.filter((a) => a.id !== id);
  const c = db.daily_content.find((x) => x.day_number === row.day_number && x.session === row.session);
  if (c && c.audio_url === row.file_url) c.audio_url = null;
  commit();
}

// Reset helper for dev
export function resetDB() {
  cache = emptyDB();
  save(cache);
  ensureSeeded();
  notify();
}
