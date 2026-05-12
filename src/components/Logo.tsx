export function Logo({ size = "default" }: { size?: "default" | "small" }) {
  const isSm = size === "small";
  return (
    <div className="flex items-center gap-2">
      <span
        className={`font-display tracking-tight text-gold ${isSm ? "text-base" : "text-lg"}`}
        style={{ letterSpacing: "0.04em" }}
      >
        ENGLISH MEDIA
      </span>
      <span
        className={`inline-flex items-center rounded-full border border-golddim/70 px-2 py-[2px] text-gold ${
          isSm ? "text-[9px]" : "text-[10px]"
        }`}
        style={{ letterSpacing: "0.2em" }}
      >
        CLUB
      </span>
    </div>
  );
}
