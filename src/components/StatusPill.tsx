import type { ServerStatus } from "@/hooks/useServerStatus";
import { cn } from "@/utils/cn";

const COPY = {
  online: {
    label: "Server online",
    dot: "bg-emerald-400",
    text: "text-emerald-200",
    chip: "border-emerald-400/35 bg-emerald-400/10",
  },
  offline: {
    label: "Server offline",
    dot: "bg-rose-400",
    text: "text-rose-200",
    chip: "border-rose-400/35 bg-rose-400/10",
  },
  loading: {
    label: "Checking server",
    dot: "bg-ink-soft",
    text: "text-ink-soft",
    chip: "border-white/15 bg-white/5",
  },
  unknown: {
    label: "Status unavailable",
    dot: "bg-ink-soft",
    text: "text-ink-soft",
    chip: "border-white/15 bg-white/5",
  },
} as const;

export function StatusPill({ status, className }: { status: ServerStatus; className?: string }) {
  const config = COPY[status.state];
  return (
    <span
      className={cn(
        "font-display inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase backdrop-blur",
        config.chip,
        config.text,
        className
      )}
    >
      <span className="relative flex size-2">
        {status.state === "online" ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
        ) : null}
        <span className={cn("relative inline-flex size-2 rounded-full", config.dot)} />
      </span>
      {config.label}
    </span>
  );
}
