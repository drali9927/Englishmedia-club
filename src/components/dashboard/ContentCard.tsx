import type { ContentItem, ContentType } from "@/types";

const fa = "Vazirmatn, system-ui, sans-serif";

export function ContentCard({
  item,
  index,
  type,
}: {
  item: ContentItem;
  index: number;
  type: ContentType;
}) {
  const idx = String(index + 1).padStart(2, "0");
  return (
    <div className="relative rounded-lg border border-border bg-surface p-5 pl-6 transition hover:border-borderwarm">
      <span
        className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full"
        style={{ background: "linear-gradient(180deg,#C9A227,#8B6914)" }}
      />
      <div className="absolute right-3 top-2 font-mono text-[10px] text-textmuted/70">
        {idx}
      </div>

      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-display text-[17px] text-textprimary">{item.word}</span>
        {type === "vocab" && item.ipa && (
          <span className="font-mono text-[12px] text-textmuted">{item.ipa}</span>
        )}
      </div>

      <div
        className="mt-1 text-[13px] text-goldsoft"
        style={{ fontFamily: fa, direction: "rtl", textAlign: "right" }}
      >
        {item.fa}
      </div>

      <div className="mt-3 border-t border-border pt-2 text-[12.5px] leading-[1.8]">
        {type === "vocab" ? (
          <span className="italic text-textfaint">❝ {item.example}</span>
        ) : (
          <span className="text-textfaint">→ {item.example}</span>
        )}
      </div>
    </div>
  );
}
