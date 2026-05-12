import type { ReactNode } from "react";

const fa = "Vazirmatn, system-ui, sans-serif";

export function PageHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1
          className="font-display text-[24px] text-textprimary"
          style={{ fontFamily: fa }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="mt-1 text-[12px] text-textmuted"
            style={{ fontFamily: fa, direction: "rtl" }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {right}
    </div>
  );
}

export function StatCard({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="relative rounded-xl border border-border bg-surface p-5">
      <span className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="font-display text-[28px] text-gold">{value}</div>
      <div
        className="mt-2 text-[12px] text-textmuted"
        style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
      >
        {label}
      </div>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 animate-fadein">
      <div
        className={`w-full ${wide ? "max-w-3xl" : "max-w-md"} rounded-xl border border-border bg-surface shadow-goldglowsoft`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="font-display text-[18px]" style={{ fontFamily: fa }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-md border border-border text-textmuted hover:text-textprimary"
            aria-label="close"
          >
            ×
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function FormField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <div
        className="mb-1 text-[11px] uppercase tracking-[0.16em] text-textmuted"
        style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
      >
        {label}
      </div>
      {children}
    </label>
  );
}

export const inputCls =
  "w-full rounded-md border border-border bg-bg px-3 py-2 text-[13px] text-textprimary outline-none transition focus:border-golddim";

export function GoldButton({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`gold-gradient-btn rounded-md px-4 py-2 text-[13px] font-semibold disabled:opacity-60 ${
        props.className ?? ""
      }`}
      style={{ fontFamily: fa, ...(props.style ?? {}) }}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`rounded-md border border-border bg-surface px-4 py-2 text-[13px] text-textmuted transition hover:text-textprimary ${
        props.className ?? ""
      }`}
      style={{ fontFamily: fa, ...(props.style ?? {}) }}
    >
      {children}
    </button>
  );
}
