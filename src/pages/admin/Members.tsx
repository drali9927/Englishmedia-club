import { useMemo, useState } from "react";
import {
  FormField,
  GhostButton,
  GoldButton,
  Modal,
  PageHeader,
  inputCls,
} from "@/components/admin/AdminUI";
import { createMember, listProfiles, updateProfile } from "@/lib/db";
import { LEAGUES, leagueFor } from "@/lib/league";
import { useToast } from "@/lib/toast";
import { formatDate } from "@/lib/format";
import type { Profile, LeagueKey } from "@/types";

const fa = "Vazirmatn, system-ui, sans-serif";

export default function Members() {
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | LeagueKey>("all");
  const [refresh, setRefresh] = useState(0);
  const [addOpen, setAddOpen] = useState(false);
  const [detail, setDetail] = useState<Profile | null>(null);
  const [editDay, setEditDay] = useState<Profile | null>(null);
  const [resetting, setResetting] = useState<Profile | null>(null);

  const bump = () => setRefresh((n) => n + 1);

  const profiles = useMemo(() => {
    const all = listProfiles().filter((p) => p.role === "member");
    return all
      .filter((p) => {
        if (!query) return true;
        const q = query.toLowerCase();
        return p.full_name.toLowerCase().includes(q) || p.phone.toLowerCase().includes(q);
      })
      .filter((p) => filter === "all" || leagueFor(p.days_completed).key === filter);
  }, [query, filter, refresh]);

  return (
    <div>
      <PageHeader
        title="اعضا"
        subtitle="مدیریت اعضای باشگاه"
        right={<GoldButton onClick={() => setAddOpen(true)}>+ افزودن عضو</GoldButton>}
      />

      <div className="flex flex-wrap items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجو با نام یا شماره"
          className={`${inputCls} max-w-xs`}
          style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
        />
        <div className="flex gap-2">
          {([
            { k: "all", l: "همه" },
            ...LEAGUES.map((l) => ({ k: l.key, l: l.name })),
          ] as { k: typeof filter; l: string }[]).map((f) => (
            <button
              key={f.k}
              onClick={() => setFilter(f.k)}
              className={`rounded-md border px-3 py-1.5 text-[12px] transition ${
                filter === f.k
                  ? "border-gold text-gold bg-goldglow"
                  : "border-border text-textmuted hover:text-textprimary"
              }`}
              style={{ fontFamily: fa }}
            >
              {f.l}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-border bg-surface">
        <table className="min-w-full text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] uppercase tracking-[0.16em] text-textmuted">
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>
                نام
              </th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>
                روز فعلی
              </th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>
                استریک
              </th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>
                لیگ
              </th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>
                آخرین حضور
              </th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>
                عملیات
              </th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((p) => {
              const league = leagueFor(p.days_completed);
              return (
                <tr
                  key={p.id}
                  className={`border-b border-border last:border-0 ${p.disabled ? "opacity-50" : ""}`}
                >
                  <td className="px-4 py-3" style={{ fontFamily: fa, direction: "rtl" }}>
                    <div className="font-medium">{p.full_name}</div>
                    <div className="text-[11px] text-textmuted" style={{ direction: "ltr", textAlign: "left" }}>
                      {p.phone}
                    </div>
                  </td>
                  <td className="px-4 py-3">{p.current_day}</td>
                  <td className="px-4 py-3 text-gold">{p.streak} 🔥</td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-bg px-2.5 py-1 text-[11px]"
                      style={{ color: league.color }}
                    >
                      {league.emoji} {league.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-textmuted">{formatDate(p.last_active)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <GhostButton onClick={() => setDetail(p)}>جزئیات</GhostButton>
                      <GhostButton onClick={() => setEditDay(p)}>روز</GhostButton>
                      <GhostButton onClick={() => setResetting(p)}>ریست</GhostButton>
                      <GhostButton
                        onClick={() => {
                          updateProfile(p.id, { disabled: !p.disabled });
                          toast("success", p.disabled ? "فعال شد" : "غیرفعال شد");
                          bump();
                        }}
                      >
                        {p.disabled ? "فعال‌سازی" : "غیرفعال‌سازی"}
                      </GhostButton>
                    </div>
                  </td>
                </tr>
              );
            })}
            {profiles.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[13px] text-textmuted">
                  هیچ عضوی مطابق جستجو پیدا نشد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AddMemberModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={() => {
          bump();
          toast("success", "عضو جدید اضافه شد");
        }}
      />

      <DetailModal profile={detail} onClose={() => setDetail(null)} />

      <EditDayModal
        profile={editDay}
        onClose={() => setEditDay(null)}
        onSaved={() => {
          bump();
          toast("success", "روز فعلی به‌روزرسانی شد");
        }}
      />

      <ConfirmModal
        open={!!resetting}
        onClose={() => setResetting(null)}
        title="ریست استریک"
        message={`استریک ${resetting?.full_name ?? ""} به ۰ ریست بشه؟`}
        onConfirm={() => {
          if (resetting) {
            updateProfile(resetting.id, { streak: 0 });
            toast("success", "استریک ریست شد");
            bump();
          }
          setResetting(null);
        }}
      />
    </div>
  );
}

function AddMemberModal({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}) {
  const [full_name, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!full_name || !email || !password) return;
    createMember({ full_name, phone, email, password });
    setFullName("");
    setPhone("");
    setEmail("");
    setPassword("");
    onCreated();
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="افزودن عضو جدید">
      <form onSubmit={submit} className="space-y-4">
        <FormField label="نام کامل">
          <input
            value={full_name}
            onChange={(e) => setFullName(e.target.value)}
            required
            className={inputCls}
            style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
          />
        </FormField>
        <FormField label="شماره موبایل">
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputCls}
          />
        </FormField>
        <FormField label="ایمیل">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputCls}
          />
        </FormField>
        <FormField label="رمز عبور">
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={inputCls}
          />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <GhostButton type="button" onClick={onClose}>
            انصراف
          </GhostButton>
          <GoldButton type="submit">ایجاد عضو</GoldButton>
        </div>
      </form>
    </Modal>
  );
}

function DetailModal({ profile, onClose }: { profile: Profile | null; onClose: () => void }) {
  if (!profile) return null;
  const league = leagueFor(profile.days_completed);
  return (
    <Modal open onClose={onClose} title={profile.full_name}>
      <div className="grid grid-cols-2 gap-3 text-[13px]">
        <Stat label="ایمیل" value={profile.email} ltr />
        <Stat label="شماره" value={profile.phone || "—"} ltr />
        <Stat label="روز فعلی" value={profile.current_day} />
        <Stat label="استریک فعلی" value={profile.streak} />
        <Stat label="بهترین استریک" value={profile.longest_streak} />
        <Stat label="روزهای تکمیل‌شده" value={profile.days_completed} />
        <Stat label="آخرین حضور" value={formatDate(profile.last_active)} />
        <Stat label="لیگ" value={`${league.emoji} ${league.name}`} />
      </div>
    </Modal>
  );
}

function Stat({
  label,
  value,
  ltr = false,
}: {
  label: string;
  value: React.ReactNode;
  ltr?: boolean;
}) {
  return (
    <div className="rounded-md border border-border bg-bg px-3 py-2">
      <div
        className="text-[10px] uppercase tracking-[0.16em] text-textmuted"
        style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
      >
        {label}
      </div>
      <div className={`mt-1 ${ltr ? "" : ""}`} style={ltr ? { direction: "ltr" } : {}}>
        {value}
      </div>
    </div>
  );
}

function EditDayModal({
  profile,
  onClose,
  onSaved,
}: {
  profile: Profile | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  if (!profile) return null;
  return <EditDayModalInner key={profile.id} profile={profile} onClose={onClose} onSaved={onSaved} />;
}

function EditDayModalInner({
  profile,
  onClose,
  onSaved,
}: {
  profile: Profile;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [day, setDay] = useState<number>(profile.current_day);
  return (
    <Modal open onClose={onClose} title={`ویرایش روز فعلی — ${profile.full_name}`}>
      <FormField label="روز فعلی (۱ تا ۹۰)">
        <input
          type="number"
          min={1}
          max={90}
          value={day}
          onChange={(e) => setDay(parseInt(e.target.value, 10) || 1)}
          className={inputCls}
        />
      </FormField>
      <div className="mt-4 flex justify-end gap-2">
        <GhostButton onClick={onClose}>انصراف</GhostButton>
        <GoldButton
          onClick={() => {
            updateProfile(profile.id, { current_day: Math.min(90, Math.max(1, day)) });
            onSaved();
            onClose();
          }}
        >
          ذخیره
        </GoldButton>
      </div>
    </Modal>
  );
}

function ConfirmModal({
  open,
  onClose,
  title,
  message,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-[13px] text-textmuted" style={{ fontFamily: fa, direction: "rtl" }}>
        {message}
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <GhostButton onClick={onClose}>انصراف</GhostButton>
        <GoldButton onClick={onConfirm}>تأیید</GoldButton>
      </div>
    </Modal>
  );
}
