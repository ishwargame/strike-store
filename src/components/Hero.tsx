import heroImage from "@/assets/hero-storm.jpg";
import { SERVER, SITE, formatNumber } from "@/data/site";
import type { ServerStatus } from "@/hooks/useServerStatus";
import { CopyButton } from "./CopyButton";
import { StatusPill } from "./StatusPill";
import { ArrowRightIcon, BoltMark, DiscordIcon } from "./icons";

function playersValue(status: ServerStatus): string {
  if (status.state === "loading") return "…";
  if (status.state === "offline") return "Offline";
  if (status.state === "unknown" || status.players === null) return "—";
  return status.max ? `${formatNumber(status.players)} / ${formatNumber(status.max)}` : formatNumber(status.players);
}

export function Hero({ status }: { status: ServerStatus }) {
  const stats = [
    { label: "Players online", value: playersValue(status), hint: "Live from the server" },
    {
      label: "Discord online",
      value: status.discordOnline === null ? "…" : formatNumber(status.discordOnline),
      hint: "Right now",
    },
    {
      label: "Discord members",
      value: status.discordMembers === null ? "…" : formatNumber(status.discordMembers),
      hint: "In the community",
    },
    { label: "Ranks", value: "6", hint: "Perk tiers in store" },
  ];

  return (
    <section id="top" className="relative isolate flex min-h-[min(100svh,940px)] flex-col overflow-hidden">
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_45%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(3,8,44,0.96)_0%,rgba(4,16,74,0.9)_26%,rgba(4,16,74,0.58)_50%,rgba(4,16,74,0.2)_72%,rgba(4,16,74,0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-night-deep/70 via-transparent to-night-deep"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-night-deep to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-28 pb-9 sm:px-6 sm:pt-32 lg:px-8 lg:pt-32 lg:pb-10">
        <div className="max-w-[43rem]">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill status={status} />
            <span className="font-display inline-flex items-center gap-2 rounded-full border border-bolt/30 bg-bolt/10 px-3 py-1.5 text-xs font-semibold tracking-[0.2em] text-bolt-soft uppercase backdrop-blur">
              <BoltMark className="size-3.5" />
              Java + Bedrock
            </span>
          </div>

          <h1 className="text-stroke-night mt-5 text-[clamp(2.9rem,10.5vw,5.6rem)] leading-[0.88] tracking-tight text-white uppercase">
            Survival is{" "}
            <span className="mt-2 block">
              <span className="inline-block -rotate-1 bg-bolt px-3 pr-4 text-night shadow-[7px_7px_0_0_rgba(3,8,44,0.92)]">
                Live
              </span>{" "}
              <span className="ml-3">now.</span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Strike Network is a public Minecraft <span className="text-ink">survival network</span> for Java and
            Bedrock players — survival, minigames, bedwars and PvP under one stormy sky. Copy the address and claim
            your base before someone else does.
          </p>

          <div className="panel panel-glow mt-7 p-3 sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[0.65rem] font-semibold tracking-[0.24em] text-ink-dim uppercase">
                  Java server address
                </p>
                <code
                  id="hero-ip"
                  className="mt-1 block font-mono text-[0.95rem] font-semibold break-all text-ink sm:text-lg"
                >
                  {SERVER.javaAddress}
                </code>
              </div>
              <CopyButton value={SERVER.javaAddress} targetId="hero-ip" className="w-full sm:w-auto" />
            </div>
            <p className="mt-3 border-t border-white/10 pt-3 text-xs text-ink-soft sm:text-sm">
              Bedrock: same host, port <span className="font-mono text-bolt-soft">{SERVER.bedrockPort}</span>
              <span className="mx-2 text-ink-dim">/</span>
              {SERVER.version}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={SITE.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center gap-2 rounded-lg bg-volt px-5 py-3 text-base font-bold tracking-[0.08em] text-night uppercase shadow-[0_5px_0_0_#0b6fae] transition-[transform,background-color,box-shadow] duration-150 hover:bg-[#61d2ff] active:translate-y-[3px] active:shadow-[0_2px_0_0_#0b6fae]"
            >
              <DiscordIcon className="size-5" />
              Join Discord
            </a>
            <a
              href="#join"
              className="font-display inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-base font-bold tracking-[0.08em] text-ink uppercase backdrop-blur transition-colors hover:border-volt/60 hover:text-volt"
            >
              How to join
              <ArrowRightIcon className="size-4" />
            </a>
          </div>
        </div>

        <dl className="mt-9 grid grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="panel panel-glow px-4 py-4 sm:px-5">
              <dt className="text-[0.65rem] font-semibold tracking-[0.2em] text-ink-dim uppercase">{stat.label}</dt>
              <dd className="font-display mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {stat.value}
              </dd>
              <p className="mt-0.5 text-xs text-ink-soft">{stat.hint}</p>
            </div>
          ))}
        </dl>
      </div>

      <p
        aria-hidden="true"
        style={{ writingMode: "vertical-rl" }}
        className="font-display absolute top-1/2 right-4 hidden -translate-y-1/2 text-[0.62rem] font-semibold tracking-[0.42em] text-ink-soft/50 uppercase 2xl:block"
      >
        Season 01
      </p>
    </section>
  );
}
