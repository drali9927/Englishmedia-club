import { useEffect, useState } from "react";

export function ProgressRing({ current, total = 90 }: { current: number; total?: number }) {
  const r = 28;
  const stroke = 4;
  const c = 2 * Math.PI * r;
  const ratio = Math.min(1, Math.max(0, current / total));
  const [offset, setOffset] = useState(c);

  useEffect(() => {
    const id = requestAnimationFrame(() => setOffset(c - c * ratio));
    return () => cancelAnimationFrame(id);
  }, [c, ratio]);

  const size = 2 * r + stroke * 2;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#1E1E1E"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#C9A227"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 900ms ease-out" }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center leading-none">
          <div className="font-display text-[15px] text-textprimary">{current}</div>
          <div className="mt-0.5 text-[9px] text-textmuted">/ {total}</div>
        </div>
      </div>
    </div>
  );
}
