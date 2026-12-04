export function DeviceFrame({
  children,
  raised = false,
  className,
}: {
  children: React.ReactNode;
  raised?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/5 shadow-2xl shadow-black/30 ${
        raised ? "bg-charcoal-raised" : "bg-charcoal"
      } ${className ?? ""}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
