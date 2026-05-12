import { NavLink } from "react-router-dom";
import { Logo } from "@/components/Logo";

const fa = "Vazirmatn, system-ui, sans-serif";

const items = [
  { to: "/admin", icon: "📊", label: "داشبورد", end: true },
  { to: "/admin/members", icon: "👥", label: "اعضا" },
  { to: "/admin/content", icon: "📚", label: "محتوا" },
  { to: "/admin/audio", icon: "🎙", label: "فایل‌های صوتی" },
  { to: "/admin/leagues", icon: "🏆", label: "لیگ‌ها" },
];

export function AdminSidebar({ onLogout }: { onLogout: () => void }) {
  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[240px] flex-col border-r border-border bg-surface2 lg:flex">
      <div className="border-b border-border px-5 py-5">
        <Logo />
      </div>
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {items.map((it) => (
            <li key={it.to}>
              <NavLink
                to={it.to}
                end={it.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md border-l-2 px-3 py-2.5 text-[13px] transition ${
                    isActive
                      ? "border-gold bg-goldglow text-gold"
                      : "border-transparent text-textmuted hover:text-textprimary"
                  }`
                }
                style={{ fontFamily: fa }}
              >
                <span className="text-[15px]">{it.icon}</span>
                <span>{it.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-border px-3 py-4">
        <button
          onClick={onLogout}
          className="w-full rounded-md border border-border px-3 py-2 text-[12px] text-textmuted transition hover:text-textprimary"
          style={{ fontFamily: fa }}
        >
          خروج
        </button>
      </div>
    </aside>
  );
}
