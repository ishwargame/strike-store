import serverIcon from "@/assets/server-icon.png";
import { NAV_LINKS, SERVER, SITE } from "@/data/site";
import type { ServerStatus } from "@/hooks/useServerStatus";
import { CopyButton } from "./CopyButton";
import { StatusPill } from "./StatusPill";
import { ArrowUpRightIcon, DiscordIcon, YoutubeIcon } from "./icons";

export function Footer({ status }: { status: ServerStatus }) {
  return (
    <footer className="relative border-t border-white/10 bg-night-deep">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3" aria-label="Strike Network — back to top">
              <img
                src={serverIcon}
                alt=""
                width={44}
                height={44}
                loading="lazy"
                className="size-11 rounded-xl border border-white/15 shadow-[0_0_22px_rgba(56,198,255,0.3)]"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold tracking-[0.06em] text-ink">STRIKE</span>
                <span className="font-display text-[0.62rem] font-semibold tracking-[0.34em] text-bolt">NETWORK</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
              A public Minecraft survival network for Java and Bedrock players. Survival, minigames, bedwars and PvP —
              one address, one community.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <StatusPill status={status} />
              <span className="text-xs text-ink-dim">Refreshes every 60 seconds</span>
            </div>
          </div>

          <nav aria-label="Explore">
            <h2 className="font-display text-xs font-semibold tracking-[0.24em] text-volt uppercase">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="text-ink-soft transition-colors hover:text-bolt">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-[0.24em] text-volt uppercase">Community</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-bolt"
                >
                  <DiscordIcon className="size-4 text-volt" />
                  Discord
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-bolt"
                >
                  <YoutubeIcon className="size-4 text-[#ff5c6c]" />
                  YouTube
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </li>
              <li className="text-ink-soft">
                <span className="block text-[0.65rem] font-semibold tracking-[0.2em] text-ink-dim uppercase">
                  Java IP
                </span>
                <span className="font-mono text-[0.8rem] break-all text-ink">{SERVER.javaAddress}</span>
              </li>
              <li>
                <CopyButton
                  value={SERVER.javaAddress}
                  label="Copy server IP"
                  ariaLabel="Copy the Strike Network server address"
                  className="px-4 py-2.5 text-sm"
                />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs leading-relaxed text-ink-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Strike Network. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
          </p>
        </div>
      </div>
    </footer>
  );
}
