import { useEffect, useState } from "react";
import serverIcon from "@/assets/server-icon.png";
import { NAV_LINKS, SITE } from "@/data/site";
import { cn } from "@/utils/cn";
import { CloseIcon, DiscordIcon, MenuIcon } from "./icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const ids = NAV_LINKS.map((link) => link.id);

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      const probe = window.innerHeight * 0.35;
      let current: string = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      const doc = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onHash = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-white/10 bg-night-deep/90 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl"
          : "border-transparent bg-gradient-to-b from-night-deep/85 via-night-deep/35 to-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-3" aria-label="Strike Network — back to top">
          <img
            src={serverIcon}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-xl border border-white/15 shadow-[0_0_22px_rgba(56,198,255,0.35)] transition-shadow group-hover:shadow-[0_0_28px_rgba(255,180,0,0.45)]"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-[0.06em] text-ink">STRIKE</span>
            <span className="font-display text-[0.62rem] font-semibold tracking-[0.34em] text-bolt">NETWORK</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "font-display relative rounded-full px-3 py-2 text-[0.82rem] font-semibold tracking-[0.14em] uppercase transition-colors",
                  isActive ? "text-bolt" : "text-ink-soft hover:text-ink"
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-bolt transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-volt px-4 py-2.5 font-display text-sm font-bold tracking-[0.1em] text-night uppercase shadow-[0_4px_0_0_#0b6fae] transition-[transform,background-color,box-shadow] hover:bg-[#61d2ff] active:translate-y-[2px] active:shadow-[0_2px_0_0_#0b6fae] lg:inline-flex"
          >
            <DiscordIcon className="size-4" />
            Discord
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-ink transition-colors hover:border-volt/50 hover:text-volt lg:hidden"
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-night-deep/97 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 pt-3 pb-2 sm:px-6">
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "font-display flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold tracking-[0.14em] uppercase transition-colors",
                        isActive
                          ? "border-bolt/50 bg-bolt/10 text-bolt"
                          : "border-white/10 bg-white/5 text-ink-soft hover:text-ink"
                      )}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={cn("size-1.5 rounded-full", isActive ? "bg-bolt" : "bg-white/20")}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mx-auto max-w-7xl px-4 pt-2 pb-5 sm:px-6">
            <a
              href={SITE.discord}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-volt px-4 py-3 font-display text-base font-bold tracking-[0.1em] text-night uppercase shadow-[0_4px_0_0_#0b6fae] active:translate-y-[2px] active:shadow-[0_2px_0_0_#0b6fae]"
            >
              <DiscordIcon className="size-5" />
              Join the Discord
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
