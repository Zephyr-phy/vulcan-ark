export function LogoMark({ className = "" }: { className?: string }) {
  // Placeholder: swap with your final logo later (SVG recommended).
  return (
    <div
      className={[
        "grid place-items-center rounded-xl border border-line bg-surface",
        "h-9 w-9",
        className,
      ].join(" ")}
      aria-label="Vulcan-ark logo placeholder"
      title="Logo placeholder"
    >
      <div className="h-3 w-3 rounded-sm bg-lake/20" />
    </div>
  );
}
