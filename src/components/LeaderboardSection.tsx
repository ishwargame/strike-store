import { useEffect, useState } from "react";
import {
  BOARD_UPDATED,
  LEADERBOARD_ENDPOINT_LABEL,
  formatNumber,
  type BoardCategory,
} from "@/data/site";
import { LIVE_POLL_MS, SAMPLE_TICK_MS, useLeaderboard, type LeaderboardMode } from "@/hooks/useLeaderboard";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { RefreshIcon } from "./icons";

const POSITION_STYLES = ["text-bolt", "text-[#cbd5f5]", "text-[#d99b62]"];
const NO_DELTAS: Record<string, number> = {};

const MODE_BADGES: Record<LeaderboardMode, { label: string; dot: string; chip: string; text: string }> = {
  live: {
    label: "Live",
    dot: "bg-emerald-400",
    chip: "border-emerald-400/35 bg-emerald-400/10",
    text: "text-emerald-200",
  },
  sample: {
    label: "Live demo",
    dot: "bg-bolt",
    chip: "border-bolt/35 bg-bolt/10",
    text: "text-bolt-soft",
  },
  loading: {
    label: "Connecting",
    dot: "bg-ink-soft",
    chip: "border-white/15 bg-white/5",
    text: "text-ink-soft",
  },
};

function formatAgo(timestamp: number, now: number): string {
  const seconds = Math.max(0, Math.round((now - timestamp) / 1000));
  if (seconds < 5) return "just now";
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  return `${Math.floor(minutes / 60)}h ago`;
}

/** Ticks once a second so "Updated 12s ago" stays truthful without re-rendering the boards. */
function RelativeTime({ timestamp }: { timestamp: number | null }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timestamp === null) return <>Waiting for the first update…</>;

  return (
    <time dateTime={new Date(timestamp).toISOString()} title={new Date(timestamp).toLocaleString("en-IN")}>
      Updated {formatAgo(timestamp, now)}
    </time>
  );
}

type FeedStatusProps = {
  mode: LeaderboardMode;
  updatedAt: number | null;
  refreshing: boolean;
  onRefresh: () => void;
};

function FeedStatus({ mode, updatedAt, refreshing, onRefresh }: FeedStatusProps) {
  const badge = MODE_BADGES[mode];
  const hint =
    mode === "live"
      ? `Real stats from ${LEADERBOARD_ENDPOINT_LABEL}, refreshed every ${Math.round(LIVE_POLL_MS / 1000)}s.`
      : `Sample activity, refreshed every ${Math.round(SAMPLE_TICK_MS / 1000)}s. Deploy ${LEADERBOARD_ENDPOINT_LABEL} for real stats.`;

  return (
    <div className="panel w-full p-4 sm:w-auto sm:max-w-xs sm:min-w-[19rem]">
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "font-display inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase",
            badge.chip,
            badge.text
          )}
        >
          <span className="relative flex size-2">
            {mode === "live" ? (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            ) : null}
            <span className={cn("relative inline-flex size-2 rounded-full", badge.dot)} />
          </span>
          {badge.label}
        </span>
        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          aria-label="Refresh leaderboard now"
          title="Refresh now"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-ink-soft transition-colors hover:border-volt/60 hover:text-volt disabled:opacity-60"
        >
          <RefreshIcon className={cn("size-4", refreshing && "animate-spin")} />
        </button>
      </div>
      <p className="mt-3 text-xs font-semibold tracking-wide text-ink">
        <RelativeTime timestamp={updatedAt} />
      </p>
      <p className="mt-1 text-[0.7rem] leading-snug text-ink-dim">{hint}</p>
    </div>
  );
}

function BoardCard({ category, deltas }: { category: BoardCategory; deltas: Record<string, number> }) {
  const rows = category.rows.slice(0, 10);

  return (
    <article className="panel panel-glow flex h-full flex-col p-5 sm:p-6">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/10 pb-4">
        <h3 className="font-display text-2xl tracking-wide text-ink uppercase">{category.title}</h3>
        <p className="font-display text-[0.68rem] font-semibold tracking-[0.22em] text-volt uppercase">
          Top 10 · {category.unit}
        </p>
      </header>

      <ol className="mt-3 space-y-1">
        {rows.map(([name, value], index) => {
          const delta = deltas[name] ?? 0;
          return (
            <li
              key={name}
              className={cn(
                "flex items-center gap-3 rounded-lg border border-transparent px-2.5 py-2 transition-colors sm:px-3",
                index === 0
                  ? "border-bolt/20 bg-gradient-to-r from-bolt/15 via-bolt/5 to-transparent"
                  : "hover:bg-white/5",
                delta > 0 && "animate-row-flash"
              )}
            >
              <span
                className={cn(
                  "font-display w-6 shrink-0 text-right text-base font-bold tabular-nums",
                  POSITION_STYLES[index] ?? "text-ink-dim"
                )}
              >
                {index + 1}
              </span>
              <span
                aria-hidden="true"
                className="font-display flex size-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-xs font-bold text-ink-soft uppercase"
              >
                {name.slice(0, 1)}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink sm:text-base" title={name}>
                {name}
              </span>
              {delta > 0 ? (
                <span
                  className="font-display animate-delta-pop shrink-0 rounded-md bg-emerald-400/15 px-1.5 py-0.5 text-xs font-bold text-emerald-300 tabular-nums ring-1 ring-emerald-400/25"
                  title={`+${formatNumber(delta)} since the last update`}
                >
                  +{formatNumber(delta)}
                </span>
              ) : null}
              <span
                className={cn(
                  "font-display shrink-0 text-base font-bold tabular-nums sm:text-lg",
                  index === 0 ? "text-bolt-soft" : "text-ink"
                )}
              >
                {formatNumber(value)}
              </span>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

export function LeaderboardSection() {
  const { boards, mode, updatedAt, deltas, refreshing, refresh } = useLeaderboard();

  return (
    <section
      id="leaderboard"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/5 bg-night-900/60 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(75%_65%_at_50%_40%,black,transparent)]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="03 — Leaderboard"
            title={
              <>
                Hall of <span className="text-bolt">fame</span>
              </>
            }
            description="The grind pays off. Season 1 leaders across kills, money and playtime — plus the deaths column nobody wants to top."
          />
          <FeedStatus mode={mode} updatedAt={updatedAt} refreshing={refreshing} onRefresh={refresh} />
        </div>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2">
          {boards.map((category, index) => (
            <Reveal key={category.title} delay={index * 70} className="h-full">
              <BoardCard category={category} deltas={deltas[category.title] ?? NO_DELTAS} />
            </Reveal>
          ))}
        </div>

        <p className="mt-7 text-xs leading-relaxed text-ink-dim">
          Names are shown exactly as they appear in-game. Ties are listed in the order recorded by the server.
          {mode === "sample" ? ` Demo feed starts from the ${BOARD_UPDATED} snapshot.` : null}
        </p>
      </div>
    </section>
  );
}
