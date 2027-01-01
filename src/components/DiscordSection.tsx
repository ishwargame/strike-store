import { SITE, formatNumber } from "@/data/site";
import type { ServerStatus } from "@/hooks/useServerStatus";
import { Reveal } from "./Reveal";
import { ArrowRightIcon, CheckIcon, DiscordIcon } from "./icons";

const DISCORD_PERKS = [
  "Announcements the moment the server updates",
  "Report bugs and get help joining",
  "Rank delivery and support tickets",
  "Events, giveaways and season resets",
];

const DISCORD_CHANNELS = ["#announcements", "#help", "#tickets", "#events", "#bug-reports", "#showcase"];

const BUY_STEPS = [
  { title: "Open a ticket", copy: "Head to #tickets and tell staff which rank you want." },
  { title: "Pay in INR or USD", copy: "UPI, PayPal or gift card — whichever suits you." },
  { title: "Get your perks", copy: "Staff apply the rank to your Minecraft username." },
];

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-night-deep/60 px-4 py-2.5">
      <dt className="text-[0.6rem] font-semibold tracking-[0.2em] text-ink-dim uppercase">{label}</dt>
      <dd className="font-display text-xl leading-tight font-bold text-ink">{value}</dd>
    </div>
  );
}

export function DiscordSection({ status }: { status: ServerStatus }) {
  const members = status.discordMembers === null ? "…" : formatNumber(status.discordMembers);
  const online = status.discordOnline === null ? "…" : formatNumber(status.discordOnline);

  return (
    <section id="discord" className="relative isolate scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(900px_420px_at_75%_10%,rgba(18,48,143,0.55),transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="panel panel-glow relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-24 size-80 rounded-full bg-volt/20 opacity-40 blur-3xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
              <div>
                <div className="flex items-center gap-3.5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-volt/15 text-volt ring-1 ring-volt/30">
                    <DiscordIcon className="size-6" />
                  </span>
                  <div>
                    <p className="font-display text-[0.68rem] font-semibold tracking-[0.26em] text-volt uppercase">
                      04 — Community
                    </p>
                    <h2 className="font-display mt-1.5 text-3xl tracking-wide text-ink uppercase sm:text-4xl">
                      Join our Discord
                    </h2>
                  </div>
                </div>

                <p className="mt-5 max-w-xl text-[0.975rem] leading-relaxed text-ink-soft">
                  Announcements, server updates and the fastest way to reach staff. Report a problem, get help joining
                  or just hang out with the rest of the network.
                </p>

                <dl className="mt-6 grid max-w-sm grid-cols-2 gap-3">
                  <StatPill label="Members" value={members} />
                  <StatPill label="Online now" value={online} />
                </dl>

                <ul className="mt-6 grid gap-2.5 text-sm text-ink-soft sm:grid-cols-2 sm:gap-x-6">
                  {DISCORD_PERKS.map((perk) => (
                    <li key={perk} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-volt" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {DISCORD_CHANNELS.map((channel) => (
                    <li
                      key={channel}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink-soft"
                    >
                      {channel}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href={SITE.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display inline-flex w-full items-center justify-center gap-2 rounded-lg bg-volt px-5 py-3 text-base font-bold tracking-[0.08em] text-night uppercase shadow-[0_5px_0_0_#0b6fae] transition-[transform,background-color,box-shadow] duration-150 hover:bg-[#61d2ff] active:translate-y-[3px] active:shadow-[0_2px_0_0_#0b6fae] sm:w-auto"
                  >
                    <DiscordIcon className="size-5" />
                    Join the Discord server
                  </a>
                </div>
              </div>

              <aside className="rounded-2xl border border-white/10 bg-night-deep/70 p-6 self-center">
                <p className="font-display text-[0.68rem] font-semibold tracking-[0.24em] text-bolt uppercase">
                  Buying a rank?
                </p>
                <h3 className="font-display mt-2 text-2xl tracking-wide text-ink uppercase">Three steps, no bot</h3>
                <ol className="mt-5 space-y-4">
                  {BUY_STEPS.map((step, index) => (
                    <li key={step.title} className="flex gap-3.5">
                      <span
                        aria-hidden="true"
                        className="font-display flex size-7 shrink-0 items-center justify-center rounded-md bg-bolt/15 text-sm font-bold text-bolt ring-1 ring-bolt/25"
                      >
                        {index + 1}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-ink">{step.title}</span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">{step.copy}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <a
                  href="#store"
                  className="font-display mt-6 inline-flex items-center gap-2 rounded-lg border border-bolt/40 bg-bolt/10 px-4 py-2.5 text-sm font-bold tracking-[0.1em] text-bolt uppercase transition-colors hover:border-bolt hover:bg-bolt/20 hover:text-bolt-soft"
                >
                  See the ranks
                  <ArrowRightIcon className="size-4" />
                </a>
              </aside>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
