import { useMemo, useState } from "react";
import {
  FormField,
  GhostButton,
  GoldButton,
  PageHeader,
  inputCls,
} from "@/components/admin/AdminUI";
import {
  addAudioFile,
  getContent,
  listAllContent,
  upsertContent,
} from "@/lib/db";
import { useToast } from "@/lib/toast";
import type { ContentItem, ContentType, DailyContent, Session } from "@/types";

const fa = "Vazirmatn, system-ui, sans-serif";

const SESSION_LIST: { key: Session; emoji: string; label: string }[] = [
  { key: "morning", emoji: "☀️", label: "Morning" },
  { key: "midday", emoji: "⚡", label: "Midday" },
  { key: "evening", emoji: "🌙", label: "Evening" },
];

function dayStatusFor(day: number, all: DailyContent[]): "full" | "partial" | "empty" {
  const count = all.filter((c) => c.day_number === day).length;
  if (count === 0) return "empty";
  if (count === 3) return "full";
  return "partial";
}

export default function Content() {
  const [selected, setSelected] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const all = useMemo(() => listAllContent(), [refresh]);

  return (
    <div>
      <PageHeader title="محتوا" subtitle="ساخت و ویرایش محتوای روزانه" />

      {/* Day selector */}
      <div className="rounded-xl border border-border bg-surface p-4">
        <div className="mb-4 flex items-center gap-3 text-[12px] text-textmuted">
          <LegendDot color="#1a3b08" /> <span style={{ fontFamily: fa }}>کامل</span>
          <LegendDot color="#3b2a08" /> <span style={{ fontFamily: fa }}>ناقص</span>
          <LegendDot color="#1E1E1E" /> <span style={{ fontFamily: fa }}>خالی</span>
        </div>
        <div className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: 90 }, (_, i) => i + 1).map((d) => {
            const st = dayStatusFor(d, all);
            const isSelected = selected === d;
            const bg =
              st === "full" ? "bg-[#1a3b08] border-[#2c5810] text-[#a6d860]"
                : st === "partial" ? "bg-[#3b2a08] border-[#5a4210] text-[#e0b048]"
                : "bg-bg border-border text-textmuted";
            return (
              <button
                key={d}
                onClick={() => setSelected(d)}
                className={`rounded-md border px-1 py-2 text-[11px] transition ${bg} ${
                  isSelected ? "ring-1 ring-gold" : ""
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {SESSION_LIST.map((s) => (
          <SessionPanel
            key={s.key}
            day={selected}
            session={s.key}
            emoji={s.emoji}
            label={s.label}
            onSaved={() => setRefresh((n) => n + 1)}
          />
        ))}
      </div>
    </div>
  );
}

function LegendDot({ color }: { color: string }) {
  return <span className="h-3 w-3 rounded-sm border border-border" style={{ background: color }} />;
}

function SessionPanel({
  day,
  session,
  emoji,
  label,
  onSaved,
}: {
  day: number;
  session: Session;
  emoji: string;
  label: string;
  onSaved: () => void;
}) {
  const toast = useToast();
  const existing = getContent(day, session);
  return (
    <SessionPanelInner
      key={`${day}-${session}-${existing?.id ?? "new"}`}
      day={day}
      session={session}
      emoji={emoji}
      label={label}
      existing={existing}
      onSaved={() => {
        toast("success", "محتوا ذخیره شد");
        onSaved();
      }}
    />
  );
}

function emptyItem(): ContentItem {
  return { word: "", ipa: "", fa: "", example: "" };
}

function SessionPanelInner({
  day,
  session,
  emoji,
  label,
  existing,
  onSaved,
}: {
  day: number;
  session: Session;
  emoji: string;
  label: string;
  existing: DailyContent | undefined;
  onSaved: () => void;
}) {
  const [theme, setTheme] = useState(existing?.theme ?? "");
  const [themeTag, setThemeTag] = useState(existing?.theme_tag ?? "");
  const [type, setType] = useState<ContentType>(existing?.type ?? "vocab");
  const [items, setItems] = useState<ContentItem[]>(existing?.items ?? [emptyItem()]);
  const audioUrl = existing?.audio_url ?? null;

  function updateItem(idx: number, patch: Partial<ContentItem>) {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  }
  function removeItem(idx: number) {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  }
  function addItem() {
    if (items.length >= 5) return;
    setItems((prev) => [...prev, emptyItem()]);
  }

  function onAudioPick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      addAudioFile({
        day_number: day,
        session,
        file_url: dataUrl,
        file_name: f.name,
      });
      onSaved();
    };
    reader.readAsDataURL(f);
  }

  function save() {
    upsertContent({
      day_number: day,
      session,
      type,
      theme,
      theme_tag: themeTag,
      items,
      audio_url: audioUrl,
    });
    onSaved();
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-[16px]">
          <span className="mr-2">{emoji}</span>
          {label} — Day {day}
        </h3>
        <div className="flex rounded-md border border-border bg-bg p-0.5 text-[11px]">
          {(["vocab", "phrases"] as ContentType[]).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded px-2.5 py-1 transition ${
                type === t ? "bg-gold text-black font-semibold" : "text-textmuted"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <FormField label="Theme">
          <input value={theme} onChange={(e) => setTheme(e.target.value)} className={inputCls} />
        </FormField>
        <FormField label="Theme Tag">
          <input value={themeTag} onChange={(e) => setThemeTag(e.target.value)} className={inputCls} />
        </FormField>
      </div>

      <div className="mt-4 rounded-md border border-border bg-bg p-3">
        <div className="mb-2 flex items-center justify-between text-[12px]">
          <span className="text-textmuted" style={{ fontFamily: fa }}>
            فایل صوتی
          </span>
          {audioUrl ? (
            <span className="text-success">✓ آپلود شده</span>
          ) : (
            <span className="text-textmuted">ندارد</span>
          )}
        </div>
        <label className="block">
          <span className="sr-only">audio file</span>
          <input
            type="file"
            accept=".mp3,.m4a,.wav,audio/*"
            onChange={onAudioPick}
            className="block w-full text-[12px] text-textmuted file:mr-3 file:rounded-md file:border file:border-border file:bg-surface file:px-3 file:py-1.5 file:text-textprimary"
          />
        </label>
      </div>

      <div className="mt-4 space-y-3">
        {items.map((it, idx) => (
          <div key={idx} className="rounded-md border border-border bg-bg p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-textmuted">
              <span className="font-mono">#{String(idx + 1).padStart(2, "0")}</span>
              {items.length > 1 && (
                <button
                  onClick={() => removeItem(idx)}
                  className="text-[11px] text-textmuted hover:text-[#ff6b6b]"
                >
                  حذف
                </button>
              )}
            </div>
            <div className="grid gap-2">
              <input
                placeholder={type === "vocab" ? "Word" : "Phrase"}
                value={it.word}
                onChange={(e) => updateItem(idx, { word: e.target.value })}
                className={inputCls}
              />
              {type === "vocab" && (
                <input
                  placeholder="IPA — /ˈsæmpl/"
                  value={it.ipa ?? ""}
                  onChange={(e) => updateItem(idx, { ipa: e.target.value })}
                  className={`${inputCls} font-mono`}
                />
              )}
              <input
                placeholder="معنی فارسی"
                value={it.fa}
                onChange={(e) => updateItem(idx, { fa: e.target.value })}
                className={inputCls}
                style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
              />
              <input
                placeholder="Example sentence"
                value={it.example}
                onChange={(e) => updateItem(idx, { example: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
        ))}
        {items.length < 5 && (
          <button
            onClick={addItem}
            className="w-full rounded-md border border-dashed border-border bg-bg/40 py-2 text-[12px] text-textmuted transition hover:text-gold"
            style={{ fontFamily: fa }}
          >
            + اضافه کردن
          </button>
        )}
      </div>

      <div className="mt-5 flex justify-end">
        <GoldButton onClick={save}>ذخیره</GoldButton>
      </div>
    </div>
  );
}
