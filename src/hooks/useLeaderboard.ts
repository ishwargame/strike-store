import { useCallback, useEffect, useRef, useState } from "react";
import { BOARD, LEADERBOARD_ENDPOINT, type BoardCategory } from "@/data/site";

export type LeaderboardMode = "loading" | "live" | "sample";

/** category title -> player name -> amount gained since the previous update */
export type LeaderboardDeltas = Record<string, Record<string, number>>;

export type LeaderboardResult = {
  boards: BoardCategory[];
  mode: LeaderboardMode;
  updatedAt: number | null;
  deltas: LeaderboardDeltas;
  refreshing: boolean;
  refresh: () => void;
};

/** How often the demo feed advances while no live endpoint is answering. */
export const SAMPLE_TICK_MS = 9_000;
/** How often a real leaderboard.php endpoint is polled. */
export const LIVE_POLL_MS = 60_000;
const FETCH_TIMEOUT_MS = 6_000;

const UNIT_RULES: { pattern: RegExp; unit: string }[] = [
  { pattern: /kill/i, unit: "kills" },
  { pattern: /money|coin|balance|shop/i, unit: "coins" },
  { pattern: /play ?time|hours?/i, unit: "hours" },
  { pattern: /death/i, unit: "deaths" },
];

function unitFor(title: string): string {
  return UNIT_RULES.find((rule) => rule.pattern.test(title))?.unit ?? "points";
}

function cloneBoards(boards: BoardCategory[]): BoardCategory[] {
  return boards.map((board) => ({
    ...board,
    rows: board.rows.map(([name, value]) => [name, value] as [string, number]),
  }));
}

/** Accepts the leaderboard.php shape: { "Top Kills": [["name", 12], ...], ... } */
function parseLiveBoards(payload: unknown): BoardCategory[] | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;

  const boards: BoardCategory[] = [];
  for (const [rawTitle, rawRows] of Object.entries(payload as Record<string, unknown>)) {
    if (!Array.isArray(rawRows)) continue;

    const rows: [string, number][] = [];
    for (const entry of rawRows) {
      if (!Array.isArray(entry) || entry.length < 2) continue;
      const rawName = entry[0] as unknown;
      const rawValue = entry[1] as unknown;
      const name = typeof rawName === "string" ? rawName.trim() : "";
      const value = typeof rawValue === "number" ? rawValue : Number(rawValue);
      if (!name || !Number.isFinite(value)) continue;
      rows.push([name, value]);
    }
    if (rows.length === 0) continue;

    rows.sort((a, b) => b[1] - a[1]);
    boards.push({
      title: rawTitle.replace(/\s*\([^)]*\)\s*/g, " ").trim() || rawTitle,
      unit: unitFor(rawTitle),
      rows: rows.slice(0, 10),
    });
  }

  return boards.length > 0 ? boards : null;
}

function diffDeltas(previous: BoardCategory[], next: BoardCategory[]): LeaderboardDeltas {
  const deltas: LeaderboardDeltas = {};
  const before = new Map(previous.map((board) => [board.title, new Map(board.rows)]));

  for (const board of next) {
    const oldRows = before.get(board.title);
    if (!oldRows) continue;
    for (const [name, value] of board.rows) {
      const previousValue = oldRows.get(name);
      if (previousValue !== undefined && value > previousValue) {
        (deltas[board.title] ??= {})[name] = value - previousValue;
      }
    }
  }
  return deltas;
}

/** Weighted random pick; `weight` receives the zero-based rank. */
function pickIndex(length: number, weight: (index: number) => number, rng: () => number): number {
  const weights = Array.from({ length }, (_, index) => weight(index));
  const total = weights.reduce((sum, value) => sum + value, 0);
  let roll = rng() * total;
  for (let index = 0; index < length; index += 1) {
    roll -= weights[index];
    if (roll <= 0) return index;
  }
  return length - 1;
}

/** One step of demo activity so the feed keeps moving without a backend. */
function advanceBoards(boards: BoardCategory[], showDeltas = true, rng: () => number = Math.random) {
  const next = cloneBoards(boards);
  // The first tick may show fictional numbers, but only real transitions get highlighted.
  const deltas: LeaderboardDeltas = {};

  for (const board of next) {
    const rows = board.rows;
    if (rows.length === 0) continue;

    const bump = (index: number, amount: number) => {
      const [name, value] = rows[index];
      rows[index] = [name, value + amount];
      const playerDeltas = (deltas[board.title] ??= {});
      playerDeltas[name] = (playerDeltas[name] ?? 0) + amount;
    };

    switch (board.unit) {
      case "kills": {
        const events = rng() < 0.35 ? 2 : 1;
        for (let i = 0; i < events; i += 1) {
          bump(
            pickIndex(rows.length, (index) => 1 / (index + 1), rng),
            rng() < 0.22 ? 2 : 1
          );
        }
        break;
      }
      case "coins": {
        const events = 2 + Math.floor(rng() * 3);
        for (let i = 0; i < events; i += 1) {
          bump(
            pickIndex(rows.length, (index) => 1 / Math.sqrt(index + 1), rng),
            400 + Math.floor(rng() * 2600)
          );
        }
        break;
      }
      case "hours": {
        if (rng() < 0.6) {
          bump(
            pickIndex(rows.length, (index) => 1 / (index + 1), rng),
            1
          );
        }
        break;
      }
      case "deaths": {
        if (rng() < 0.7) {
          bump(
            pickIndex(rows.length, (index) => 1 / Math.sqrt(index + 1), rng),
            1
          );
        }
        break;
      }
      default: {
        bump(
          pickIndex(rows.length, () => 1, rng),
          1 + Math.floor(rng() * 4)
        );
      }
    }

    rows.sort((a, b) => b[1] - a[1]);
  }

  return { boards: next, deltas: showDeltas ? deltas : {} };
}

async function readLiveBoards(): Promise<BoardCategory[] | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(LEADERBOARD_ENDPOINT, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    return parseLiveBoards(await response.json());
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Keeps the leaderboard moving:
 * - polls `leaderboard.php` every 60s and renders it as soon as it answers;
 * - until then (or if it never does) advances a demo feed every 9s so the
 *   board still updates live, highlighting every stat that just changed.
 */
export function useLeaderboard(): LeaderboardResult {
  const [boards, setBoards] = useState<BoardCategory[]>(() => cloneBoards(BOARD));
  const [mode, setMode] = useState<LeaderboardMode>("loading");
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const [deltas, setDeltas] = useState<LeaderboardDeltas>({});
  const [refreshing, setRefreshing] = useState(false);

  const boardsRef = useRef(boards);
  const liveRef = useRef(false);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const demoTicksRef = useRef(0);

  useEffect(() => {
    boardsRef.current = boards;
  }, [boards]);

  const applyLive = useCallback((live: BoardCategory[]) => {
    const previous = boardsRef.current;
    liveRef.current = true;
    boardsRef.current = live;
    setBoards(live);
    setDeltas(diffDeltas(previous, live));
    setUpdatedAt(Date.now());
    setMode("live");
  }, []);

  const stepDemo = useCallback((showDeltas = true) => {
    const { boards: next, deltas: nextDeltas } = advanceBoards(boardsRef.current, showDeltas);
    boardsRef.current = next;
    setBoards(next);
    setDeltas(nextDeltas);
    setUpdatedAt(Date.now());
    setMode("sample");
  }, []);

  const sync = useCallback(async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    if (mountedRef.current) setRefreshing(true);
    try {
      const live = await readLiveBoards();
      if (!mountedRef.current) return;
      if (live) {
        applyLive(live);
      } else if (!liveRef.current) {
        // First contact: seed the demo feed quietly, later ticks highlight their gains.
        stepDemo(demoTicksRef.current > 0);
        demoTicksRef.current += 1;
      }
    } finally {
      busyRef.current = false;
      if (mountedRef.current) setRefreshing(false);
    }
  }, [applyLive, stepDemo]);

  useEffect(() => {
    mountedRef.current = true;
    void sync();

    let liveTimer: number | undefined;
    let demoTimer: number | undefined;

    const stopTimers = () => {
      if (liveTimer !== undefined) window.clearInterval(liveTimer);
      if (demoTimer !== undefined) window.clearInterval(demoTimer);
      liveTimer = undefined;
      demoTimer = undefined;
    };

    const startTimers = () => {
      stopTimers();
      liveTimer = window.setInterval(() => void sync(), LIVE_POLL_MS);
      demoTimer = window.setInterval(() => {
        if (liveRef.current) return;
        stepDemo(true);
        demoTicksRef.current += 1;
      }, SAMPLE_TICK_MS);
    };

    startTimers();

    // Do not burn network or timers while the tab is in the background.
    const onVisibilityChange = () => {
      if (document.hidden) {
        stopTimers();
        return;
      }
      void sync();
      startTimers();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      mountedRef.current = false;
      stopTimers();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [sync, stepDemo]);

  const refresh = useCallback(() => {
    void sync();
  }, [sync]);

  return { boards, mode, updatedAt, deltas, refreshing, refresh };
}
