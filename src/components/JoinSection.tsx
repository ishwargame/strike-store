import type { ReactNode } from "react";
import { SERVER, SITE } from "@/data/site";
import { CopyButton } from "./CopyButton";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ArrowUpRightIcon, CubeIcon, DiscordIcon } from "./icons";

type Edition = {
  id: string;
  badge: string;
  title: string;
  platforms: string;
  steps: ReactNode[];
  addressLabel: string;
  address: string;
  port?: string;
  copyLabel: string;
  footnote: string;
  accent: string;
};

const EDITIONS: Edition[] = [
  {
    id: "java",
    badge: "Java Edition",
    title: "Java Edition",
    platforms: "Windows · macOS · Linux",
    steps: [
      <>
        Open Minecraft and head to <span className="text-ink">Multiplayer</span> → <span className="text-ink">Add Server</span>.
      </>,
      <>
        Paste the address below into the <span className="text-ink">Server Address</span> field.
      </>,
      <>
        Save, join the network and pick <span className="text-ink">Survival</span> from the compass.
      </>,
    ],
    addressLabel: "Server address",
    address: SERVER.javaAddress,
    copyLabel: "Copy IP",
    footnote: `Works on Java ${SERVER.version.replace("Java ", "")}.`,
    accent: "#38c6ff",
  },
  {
    id: "bedrock",
    badge: "Bedrock Edition",
    title: "Bedrock Edition",
    platforms: "Phone · Console · Windows",
    steps: [
      <>
        Tap <span className="text-ink">Play</span> → <span className="text-ink">Servers</span> → scroll down →{" "}
        <span className="text-ink">Add Server</span>.
      </>,
      <>
        Enter the address below and set the port field to <span className="font-mono text-ink">{SERVER.bedrockPort}</span>.
      </>,
      <>
        Save and join — the network shows up as <span className="text-ink">Strike Network S1</span>.
      </>,
    ],
    addressLabel: "Server address",
    address: SERVER.bedrockAddress,
    port: String(SERVER.bedrockPort),
    copyLabel: "Copy host",
    footnote: "Bedrock asks for the port separately — do not paste it into the address field.",
    accent: "#ffb400",
  },
];

function EditionCard({ edition }: { edition: Edition }) {
  const addressId = `${edition.id}-address`;
  return (
    <article className="panel panel-glow relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-12 size-56 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: edition.accent }}
      />
      <div className="relative flex items-center gap-3">
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-night-deep/70"
          style={{ color: edition.accent }}
        >
          <CubeIcon className="size-6" />
        </span>
        <div>
          <h3 className="font-display text-2xl tracking-wide text-ink uppercase sm:text-[1.7rem]">{edition.title}</h3>
          <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-ink-dim uppercase">{edition.platforms}</p>
        </div>
      </div>

      <ol className="relative mt-7 space-y-4">
        {edition.steps.map((step, index) => (
          <li key={index} className="flex gap-3.5">
            <span
              className="font-display mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-white/10 text-sm font-bold ring-1 ring-white/10"
              style={{ color: edition.accent }}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <span className="text-sm leading-relaxed text-ink-soft sm:text-[0.975rem]">{step}</span>
          </li>
        ))}
      </ol>

      <div className="relative mt-auto pt-7">
        <div className="rounded-xl border border-white/10 bg-night-deep/70 p-4">
          <p className="text-[0.65rem] font-semibold tracking-[0.24em] text-ink-dim uppercase">
            {edition.addressLabel}
          </p>
          <div className="mt-1.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <code id={addressId} className="block font-mono text-[0.95rem] font-semibold break-all text-ink sm:text-lg">
                {edition.address}
              </code>
              {edition.port ? (
                <p className="mt-1 text-xs text-ink-soft">
                  Port <span className="font-mono text-bolt-soft">{edition.port}</span>
                </p>
              ) : null}
            </div>
            <CopyButton
              value={edition.address}
              targetId={addressId}
              label={edition.copyLabel}
              className="w-full px-4 py-2.5 text-sm sm:w-auto"
            />
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-dim">{edition.footnote}</p>
      </div>
    </article>
  );
}

export function JoinSection() {
  return (
    <section id="join" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(900px_360px_at_20%_0%,rgba(18,48,143,0.6),transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 — How to join"
          title={
            <>
              Two steps to <span className="text-bolt">play</span>
            </>
          }
          description="Java or Bedrock, phone or console — everyone lands on the same survival world. Here is the short version."
        />

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2">
          {EDITIONS.map((edition, index) => (
            <Reveal key={edition.id} delay={index * 90} className="h-full">
              <EditionCard edition={edition} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="panel mt-5 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-volt/15 text-volt ring-1 ring-volt/30">
                <DiscordIcon className="size-5.5" />
              </span>
              <div>
                <h3 className="font-display text-xl tracking-wide text-ink uppercase">Stuck on a step?</h3>
                <p className="mt-1 max-w-xl text-sm text-ink-soft">
                  Ask in the <span className="text-ink">║❓ʜᴇʟᴘ</span> channel on our Discord and a staff member will
                  walk you through it — usually within a few minutes.
                </p>
              </div>
            </div>
            <a
              href={SITE.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex shrink-0 items-center gap-2 rounded-lg border border-volt/40 bg-volt/10 px-5 py-3 text-sm font-bold tracking-[0.1em] text-volt uppercase transition-colors hover:border-volt hover:bg-volt/20 hover:text-ink"
            >
              Get help
              <ArrowUpRightIcon className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
