import { RANKS, SITE, type Rank } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { CheckIcon, DiscordIcon } from "./icons";

function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function RankCard({ rank }: { rank: Rank }) {
  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-night-900/70 p-6 backdrop-blur-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
      style={{
        borderColor: withAlpha(rank.color, 0.35),
        boxShadow: `0 30px 70px -46px ${withAlpha(rank.color, 0.9)}`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${rank.color}, transparent)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 size-48 -translate-x-1/2 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ backgroundColor: rank.color }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <h3
          className="font-display text-[1.9rem] leading-none tracking-wide uppercase"
          style={{ color: rank.color, textShadow: "2px 2px 0 rgba(3,8,44,0.9)" }}
        >
          {rank.name}
        </h3>
        {rank.popular ? (
          <span className="font-display shrink-0 rounded-md bg-bolt px-2 py-1 text-[0.6rem] font-bold tracking-[0.16em] text-night uppercase shadow-[0_3px_0_0_#9c6600]">
            Most picked
          </span>
        ) : null}
      </div>
      <p className="relative mt-2 text-sm text-ink-soft">{rank.tagline}</p>

      <p className="relative mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="font-display text-5xl leading-none font-bold tracking-tight text-ink">₹{rank.priceInr}</span>
        <span className="text-sm font-semibold text-ink-dim">/ ${rank.priceUsd}</span>
      </p>

      <ul className="relative mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-ink-soft">
        {rank.perks.map((perk) => (
          <li key={perk} className="flex gap-2.5">
            <CheckIcon className="mt-0.5 size-4 shrink-0" style={{ color: rank.color }} />
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-7">
        <a
          href={SITE.discord}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get ${rank.name} on Discord`}
          className="font-display flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-base font-bold tracking-[0.06em] uppercase transition-transform duration-150 hover:brightness-110 active:translate-y-[3px] active:shadow-[0_2px_0_0_rgba(3,8,44,0.95)]!"
          style={{
            backgroundColor: rank.color,
            color: "#04104a",
            boxShadow: "0 5px 0 0 rgba(3,8,44,0.95)",
          }}
        >
          <DiscordIcon className="size-4" />
          Get {rank.name}
        </a>
        <p className="mt-3 text-center text-[0.7rem] text-ink-dim">Delivered via a Discord ticket</p>
      </div>
    </article>
  );
}

export function StoreSection() {
  return (
    <section id="store" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(1200px_560px_at_50%_-8%,rgba(18,48,143,0.62),transparent_72%)]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="02 — Store"
            title={
              <>
                Pick your <span className="text-bolt">rank</span>
              </>
            }
            description="Rank lo aur server par extra perks paao — coloured tags, extra homes, kit unlocks and cosmetics. Six tiers, each stacking on top of the last."
          />
          <div className="panel shrink-0 p-5 text-sm text-ink-soft lg:max-w-xs">
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-volt uppercase">How to buy</p>
            <p className="mt-2 leading-relaxed">
              Pick a rank, open a ticket in{" "}
              <a
                href={SITE.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="text-volt underline decoration-volt/40 underline-offset-4 transition-colors hover:text-bolt-soft"
              >
                Discord
              </a>{" "}
              and staff will apply it to your account.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {RANKS.map((rank, index) => (
            <Reveal key={rank.name} delay={index * 70} className="h-full">
              <RankCard rank={rank} />
            </Reveal>
          ))}
        </div>

        <p className="mt-7 text-xs leading-relaxed text-ink-dim">
          Prices are in INR; the USD amount is shown for reference. Ranks are applied manually after payment — keep
          your Minecraft username in the ticket.
        </p>
      </div>
    </section>
  );
}
