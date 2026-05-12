import { useState } from "react";
import {
  FormField,
  GhostButton,
  GoldButton,
  Modal,
  PageHeader,
  inputCls,
} from "@/components/admin/AdminUI";
import { addAudioFile, deleteAudioFile, listAudioFiles } from "@/lib/db";
import { useToast } from "@/lib/toast";
import { formatDate } from "@/lib/format";
import type { Session } from "@/types";

const fa = "Vazirmatn, system-ui, sans-serif";

export default function Audio() {
  const toast = useToast();
  const [refresh, setRefresh] = useState(0);
  const [open, setOpen] = useState(false);
  const files = listAudioFiles();

  return (
    <div>
      <PageHeader
        title="فایل‌های صوتی"
        subtitle="مدیریت فایل‌های صوتی روزها"
        right={<GoldButton onClick={() => setOpen(true)}>+ آپلود جدید</GoldButton>}
      />

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <table className="min-w-full text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] uppercase tracking-[0.16em] text-textmuted">
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>روز</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>جلسه</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>نام فایل</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>تاریخ آپلود</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>پیش‌نمایش</th>
              <th className="px-4 py-3 text-right font-normal" style={{ fontFamily: fa }}>حذف</th>
            </tr>
          </thead>
          <tbody>
            {files.map((f) => (
              <tr key={f.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3">{f.day_number}</td>
                <td className="px-4 py-3 capitalize">{f.session}</td>
                <td className="px-4 py-3 font-mono text-[12px]">{f.file_name}</td>
                <td className="px-4 py-3 text-textmuted">{formatDate(f.uploaded_at)}</td>
                <td className="px-4 py-3">
                  <audio controls src={f.file_url} className="h-8 max-w-[200px]" />
                </td>
                <td className="px-4 py-3">
                  <GhostButton
                    onClick={() => {
                      deleteAudioFile(f.id);
                      setRefresh((n) => n + 1);
                      toast("success", "فایل حذف شد");
                    }}
                  >
                    حذف
                  </GhostButton>
                </td>
              </tr>
            ))}
            {files.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-[13px] text-textmuted">
                  هنوز فایل صوتی آپلود نشده
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <UploadModal
        open={open}
        onClose={() => setOpen(false)}
        onUploaded={() => {
          setRefresh((n) => n + 1);
          toast("success", "فایل با موفقیت آپلود شد");
        }}
      />
    </div>
  );
}

function UploadModal({
  open,
  onClose,
  onUploaded,
}: {
  open: boolean;
  onClose: () => void;
  onUploaded: () => void;
}) {
  const [day, setDay] = useState(1);
  const [session, setSession] = useState<Session>("morning");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setBusy(true);
    const reader = new FileReader();
    reader.onload = () => {
      addAudioFile({
        day_number: day,
        session,
        file_url: reader.result as string,
        file_name: file.name,
      });
      setBusy(false);
      setFile(null);
      onUploaded();
      onClose();
    };
    reader.readAsDataURL(file);
  }

  return (
    <Modal open={open} onClose={onClose} title="آپلود فایل صوتی">
      <form onSubmit={submit} className="space-y-4">
        <FormField label="روز (۱ تا ۹۰)">
          <input
            type="number"
            min={1}
            max={90}
            value={day}
            onChange={(e) => setDay(parseInt(e.target.value, 10) || 1)}
            className={inputCls}
          />
        </FormField>
        <FormField label="جلسه">
          <select
            value={session}
            onChange={(e) => setSession(e.target.value as Session)}
            className={inputCls}
          >
            <option value="morning">Morning</option>
            <option value="midday">Midday</option>
            <option value="evening">Evening</option>
          </select>
        </FormField>
        <FormField label="فایل">
          <input
            type="file"
            accept=".mp3,.m4a,.wav,audio/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="block w-full text-[12px] text-textmuted file:mr-3 file:rounded-md file:border file:border-border file:bg-surface file:px-3 file:py-1.5 file:text-textprimary"
          />
        </FormField>
        <div className="flex justify-end gap-2 pt-2">
          <GhostButton type="button" onClick={onClose}>
            انصراف
          </GhostButton>
          <GoldButton type="submit" disabled={!file || busy}>
            {busy ? "..." : "آپلود"}
          </GoldButton>
        </div>
      </form>
    </Modal>
  );
}
