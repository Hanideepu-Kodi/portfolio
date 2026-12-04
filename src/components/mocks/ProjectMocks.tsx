/**
 * Illustrative interface sketches — not literal product screenshots.
 * Swap for real captures (see README "Assets still needed") before launch.
 */

function Bar({ w, tone = "muted" }: { w: string; tone?: "muted" | "bright" | "terracotta" }) {
  const color =
    tone === "bright" ? "bg-white/70" : tone === "terracotta" ? "bg-terracotta" : "bg-white/15";
  return <span className={`block h-2 rounded-full ${color}`} style={{ width: w }} />;
}

export function KodocMock() {
  const rows = [
    { name: "Q3 vendor contract.pdf", tag: "Legal" },
    { name: "onboarding-deck.key", tag: "People" },
    { name: "infra-runbook.md", tag: "Engineering" },
    { name: "expense-report-nov.csv", tag: "Finance" },
  ];
  return (
    <div className="grid grid-cols-[120px_1fr] gap-4 text-xs text-white/60">
      <div className="space-y-3 border-r border-white/5 pr-4">
        <Bar w="60%" tone="bright" />
        <Bar w="80%" />
        <Bar w="70%" />
        <Bar w="50%" />
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
          <span className="mono text-[11px] text-white/40">search "renewal date Q3 vendor"</span>
        </div>
        {rows.map((row) => (
          <div key={row.name} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2">
            <span className="mono text-[11px] text-white/70">{row.name}</span>
            <span className="rounded-full bg-terracotta/15 px-2 py-0.5 text-[10px] text-terracotta">
              {row.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SalesDrMock() {
  const stats = [
    { label: "Qualified leads", value: "7,300+" },
    { label: "Automation workflows", value: "3" },
    { label: "Uptime during migration", value: "100%" },
  ];
  return (
    <div className="space-y-4 text-xs text-white/60">
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-white/[0.03] p-3">
            <div className="mono text-base text-white/80">{s.value}</div>
            <div className="mt-1 text-[10px] text-white/40">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="space-y-2 rounded-lg bg-white/[0.03] p-3">
        <Bar w="90%" />
        <Bar w="65%" />
        <Bar w="75%" tone="terracotta" />
      </div>
    </div>
  );
}

export function KodiLLMMock() {
  const logs = [
    { tag: "run", text: "repo: kodoc-fe · session started", tone: "bright" as const },
    { tag: "ok", text: "typecheck clean · 0 errors", tone: "terracotta" as const },
    { tag: "agent", text: "drafting status report…", tone: "muted" as const },
  ];
  return (
    <div className="space-y-2 text-xs">
      {logs.map((log, i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-3 py-2 mono">
          <span className="text-[10px] uppercase text-white/30">{log.tag}</span>
          <span className={log.tone === "bright" ? "text-white/70" : log.tone === "terracotta" ? "text-terracotta" : "text-white/40"}>
            {log.text}
          </span>
        </div>
      ))}
    </div>
  );
}
