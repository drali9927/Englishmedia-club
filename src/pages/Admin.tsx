import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { AdminSidebar } from "@/components/admin/Sidebar";
import { useAuth } from "@/lib/auth";
import Overview from "./admin/Overview";
import Members from "./admin/Members";
import Content from "./admin/Content";
import Audio from "./admin/Audio";
import Leagues from "./admin/Leagues";

const fa = "Vazirmatn, system-ui, sans-serif";

export default function Admin() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("admin-mode");
    return () => document.body.classList.remove("admin-mode");
  }, []);

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen bg-bg">
      <AdminSidebar onLogout={handleLogout} />

      <div className="hidden min-h-screen lg:block lg:pl-[240px]">
        <main className="mx-auto max-w-6xl px-7 py-8">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="members" element={<Members />} />
            <Route path="content" element={<Content />} />
            <Route path="audio" element={<Audio />} />
            <Route path="leagues" element={<Leagues />} />
          </Routes>
        </main>
      </div>

      <div className="grid min-h-screen place-items-center px-6 text-center lg:hidden">
        <div>
          <h1 className="font-display text-[20px] text-gold">پنل ادمین فقط روی دسکتاپ</h1>
          <p className="mt-2 text-[13px] text-textmuted" style={{ fontFamily: fa, direction: "rtl" }}>
            برای دسترسی به پنل ادمین، از یک صفحه‌نمایش ۱۰۲۴ پیکسل یا بالاتر استفاده کن.
          </p>
        </div>
      </div>
    </div>
  );
}
