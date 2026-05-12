import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authLogin, ensureSeeded, getProfileByAuthId, subscribe } from "./db";
import type { Profile } from "@/types";

const SESSION_KEY = "emc:session:v1";

interface AuthSession {
  authId: string;
}

interface AuthContextValue {
  profile: Profile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: true; profile: Profile } | { ok: false; error: string }>;
  logout: () => void;
  refresh: () => void;
}

const AuthCtx = createContext<AuthContextValue | null>(null);

function loadSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const sync = useCallback(() => {
    const sess = loadSession();
    if (!sess) {
      setProfile(null);
      return;
    }
    const p = getProfileByAuthId(sess.authId) ?? null;
    setProfile(p);
  }, []);

  useEffect(() => {
    ensureSeeded();
    sync();
    setLoading(false);
    const unsub = subscribe(sync);
    return () => {
      unsub();
    };
  }, [sync]);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = authLogin(email, password);
      if (!res) return { ok: false as const, error: "ایمیل یا رمز عبور اشتباهه" };
      localStorage.setItem(SESSION_KEY, JSON.stringify({ authId: res.authId }));
      const p = getProfileByAuthId(res.authId);
      if (!p) return { ok: false as const, error: "پروفایل پیدا نشد" };
      setProfile(p);
      return { ok: true as const, profile: p };
    },
    [],
  );

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setProfile(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ profile, loading, login, logout, refresh: sync }),
    [profile, loading, login, logout, sync],
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const v = useContext(AuthCtx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
