import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

type ServerState = "loading" | "online" | "offline" | "unknown";

export type ServerStatus = {
  state: ServerState;
  players: number | null;
  max: number | null;
  discordOnline: number | null;
  discordMembers: number | null;
  checkedAt: Date | null;
};

const INITIAL: ServerStatus = {
  state: "loading",
  players: null,
  max: null,
  discordOnline: null,
  discordMembers: null,
  checkedAt: null,
};

type McSrvStat = {
  online?: boolean;
  players?: { online?: number; max?: number };
  version?: string;
};

type McStatusIo = {
  online?: boolean;
  players?: { online?: number; max?: number };
  version?: { name_clean?: string };
};

type DiscordInvite = {
  approximate_presence_count?: number;
  approximate_member_count?: number;
};

async function fetchJson<T>(url: string, signal: AbortSignal, timeoutMs = 9000): Promise<T | null> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal.addEventListener("abort", abort, { once: true });
  const timer = window.setTimeout(abort, timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
    signal.removeEventListener("abort", abort);
  }
}

function toCount(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

async function loadServer(signal: AbortSignal): Promise<Pick<ServerStatus, "state" | "players" | "max">> {
  const primary = await fetchJson<McSrvStat>(
    `https://api.mcsrvstat.us/3/play.strikenetwork.fun:19219`,
    signal
  );

  if (primary) {
    const online = primary.online === true;
    return {
      state: online ? "online" : "offline",
      players: online ? toCount(primary.players?.online) : 0,
      max: toCount(primary.players?.max),
    };
  }

  // Fallback provider, in case the primary status API is unreachable.
  const fallback = await fetchJson<McStatusIo>("https://api.mcstatus.io/v2/status/java/play.strikenetwork.fun:19219", signal);
  if (fallback) {
    const online = fallback.online === true;
    return {
      state: online ? "online" : "offline",
      players: online ? toCount(fallback.players?.online) : 0,
      max: toCount(fallback.players?.max),
    };
  }

  return { state: "unknown", players: null, max: null };
}

async function loadDiscord(signal: AbortSignal): Promise<Pick<ServerStatus, "discordOnline" | "discordMembers">> {
  const invite = await fetchJson<DiscordInvite>(
    `https://discord.com/api/v10/invites/${SITE.discordInviteCode}?with_counts=true`,
    signal
  );
  return {
    discordOnline: toCount(invite?.approximate_presence_count),
    discordMembers: toCount(invite?.approximate_member_count),
  };
}

/** Polls the live player count and Discord presence once a minute. */
export function useServerStatus(): ServerStatus {
  const [status, setStatus] = useState<ServerStatus>(INITIAL);

  useEffect(() => {
    let disposed = false;
    let current: AbortController | null = null;

    const refresh = async () => {
      current?.abort();
      const controller = new AbortController();
      current = controller;

      const [server, discord] = await Promise.all([loadServer(controller.signal), loadDiscord(controller.signal)]);
      if (disposed || controller.signal.aborted) return;

      setStatus({
        state: server.state,
        players: server.players,
        max: server.max,
        discordOnline: discord.discordOnline,
        discordMembers: discord.discordMembers,
        checkedAt: new Date(),
      });
    };

    void refresh();
    const interval = window.setInterval(() => void refresh(), 60_000);

    return () => {
      disposed = true;
      window.clearInterval(interval);
      current?.abort();
    };
  }, []);

  return status;
}
