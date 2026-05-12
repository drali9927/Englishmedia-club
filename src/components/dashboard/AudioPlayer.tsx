import { useEffect, useRef, useState } from "react";
import { formatTime } from "@/lib/format";

const fa = "Vazirmatn, system-ui, sans-serif";

export function AudioPlayer({
  url,
  label,
}: {
  url: string | null;
  label: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
  }, [url]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => setCurrent(a.currentTime);
    const onMeta = () => setDuration(a.duration || 0);
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  if (!url) {
    return (
      <div
        className="rounded-lg border border-border bg-surface px-4 py-3 text-[13px] text-textmuted"
        style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
      >
        فایل صوتی به زودی اضافه می‌شه 🎙
      </div>
    );
  }

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const a = audioRef.current;
    if (!a || !duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - r.left) / r.width;
    a.currentTime = ratio * duration;
  }

  const pct = duration ? (current / duration) * 100 : 0;

  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-surface px-4 py-3">
      <audio ref={audioRef} src={url} preload="metadata" />
      <button
        onClick={toggle}
        aria-label={playing ? "pause" : "play"}
        className={`grid h-10 w-10 place-items-center rounded-full border transition ${
          playing
            ? "border-gold bg-gold text-black"
            : "border-gold text-gold hover:bg-goldglow"
        }`}
      >
        {playing ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" />
            <rect x="14" y="5" width="4" height="14" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-[12px] text-textmuted">
          <span className="truncate">{label}</span>
          {playing && (
            <span className="ml-auto flex h-3 items-end gap-[2px]">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="block w-[2px] origin-bottom bg-gold animate-wave"
                  style={{ height: "100%", animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </span>
          )}
        </div>
        <div
          className="mt-2 h-[3px] w-full cursor-pointer overflow-hidden rounded-full bg-border"
          onClick={seek}
        >
          <div className="h-full bg-gold transition-[width]" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="shrink-0 font-mono text-[11px] text-textmuted">
        {formatTime(current)} / {formatTime(duration)}
      </div>
    </div>
  );
}
