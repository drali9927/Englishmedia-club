import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/lib/auth";

const fa = "Vazirmatn, system-ui, sans-serif";

export default function Login() {
  const { profile, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile) {
      navigate(profile.role === "admin" ? "/admin" : "/dashboard", { replace: true });
    }
  }, [profile, navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await login(email.trim(), password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(res.profile.role === "admin" ? "/admin" : "/dashboard", { replace: true });
  }

  return (
    <div className="grid min-h-screen place-items-center bg-bg px-5">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link to="/">
            <Logo />
          </Link>
        </div>

        <div className="rounded-xl border border-border bg-surface p-7 shadow-goldglowsoft">
          <h1
            className="text-center font-display text-[24px]"
            style={{ fontFamily: fa, direction: "rtl" }}
          >
            ورود به باشگاه
          </h1>
          <p
            className="mt-2 text-center text-[12px] text-textmuted"
            style={{ fontFamily: fa, direction: "rtl" }}
          >
            با اطلاعات حسابت وارد شو
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4">
            <div>
              <label
                className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-textmuted"
                style={{ direction: "ltr" }}
              >
                Email
              </label>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-md border border-border bg-bg px-3 py-2.5 text-[14px] text-textprimary outline-none transition focus:border-golddim"
              />
            </div>
            <div>
              <label
                className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-textmuted"
                style={{ direction: "ltr" }}
              >
                Password
              </label>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-md border border-border bg-bg px-3 py-2.5 text-[14px] text-textprimary outline-none transition focus:border-golddim"
              />
            </div>

            {error && (
              <div
                className="rounded-md border border-[#3a0a0a] bg-errorbg px-3 py-2 text-[12px] text-[#ff6b6b]"
                style={{ fontFamily: fa, direction: "rtl" }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="gold-gradient-btn w-full rounded-md px-4 py-2.5 text-[14px] font-semibold disabled:opacity-60"
              style={{ fontFamily: fa }}
            >
              {loading ? "..." : "ورود به باشگاه"}
            </button>
          </form>

          <p
            className="mt-5 text-center text-[12px] text-textmuted"
            style={{ fontFamily: fa, direction: "rtl" }}
          >
            Day 1 رایگانه — همین الان شروع کن
          </p>
        </div>

        <div
          className="mt-5 rounded-lg border border-border bg-surface/50 p-4 text-[11px] text-textmuted"
          style={{ fontFamily: fa, direction: "rtl" }}
        >
          <div className="mb-2 font-semibold text-goldsoft">حساب‌های دمو:</div>
          <div style={{ direction: "ltr", textAlign: "left" }}>
            <div>member@englishmedia.club / member123</div>
            <div>admin@englishmedia.club / admin123</div>
          </div>
        </div>
      </div>
    </div>
  );
}
