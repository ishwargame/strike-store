import { SITE } from "@/data/site";
import { Reveal } from "./Reveal";
import { ArrowUpRightIcon, YoutubeIcon } from "./icons";

const CHANNEL_FACTS = [
  { label: "Channel", value: SITE.youtubeChannelName },
  { label: "Focus", value: "Streams & highlights" },
  { label: "Server", value: "Strike Network S1" },
];

export function YoutubeSection() {
  return (
    <section
      id="youtube"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/5 bg-night-900/60 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(70%_60%_at_25%_30%,black,transparent)]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-display inline-flex items-center gap-2 text-sm font-semibold tracking-[0.26em] text-[#ff8a95] uppercase">
                <YoutubeIcon className="size-4 text-[#ff5c6c]" />
                05 — YouTube
              </p>
              <h2 className="text-stroke-night mt-4 text-[clamp(2.1rem,5.4vw,3.6rem)] tracking-tight text-ink uppercase">
                Latest <span className="text-bolt">stream</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
                Stream highlights, base tours and event recaps from{" "}
                <span className="text-ink">{SITE.youtubeChannelName}</span>. The player below always shows the newest
                upload from the channel.
              </p>
            </div>

            <a
              href={SITE.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold tracking-[0.1em] text-ink uppercase transition-colors hover:border-[#ff5c6c]/60 hover:text-white lg:self-auto"
            >
              <YoutubeIcon className="size-4 text-[#ff5c6c]" />
              Visit the YouTube channel
              <ArrowUpRightIcon className="size-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-[1.55fr_1fr] lg:gap-6">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)]">
              <iframe
                src={`https://www.youtube.com/embed/videoseries?list=${SITE.youtubePlaylistId}`}
                title={`${SITE.youtubeChannelName} latest stream`}
                loading="lazy"
                allow="encrypted-media; picture-in-picture; web-share; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="aspect-video w-full border-0"
              />
            </div>
          </Reveal>

          <Reveal delay={90} className="h-full">
            <aside className="panel panel-glow flex h-full flex-col p-6">
              <p className="font-display text-[0.68rem] font-semibold tracking-[0.24em] text-volt uppercase">
                Channel at a glance
              </p>
              <dl className="mt-5 space-y-4">
                {CHANNEL_FACTS.map((fact) => (
                  <div key={fact.label} className="border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                    <dt className="text-[0.6rem] font-semibold tracking-[0.2em] text-ink-dim uppercase">
                      {fact.label}
                    </dt>
                    <dd className="font-display mt-1 text-xl leading-tight font-bold text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-ink-soft">
                Want to be in the next video? Join the server, hop into a stream and say hi — the best clips end up on
                the channel.
              </p>
              <div className="mt-auto pt-7">
                <a
                  href={SITE.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#ff0033] px-5 py-3 text-base font-bold tracking-[0.08em] text-white uppercase shadow-[0_5px_0_0_#8f001d] transition-[transform,background-color,box-shadow] duration-150 hover:bg-[#ff2449] active:translate-y-[3px] active:shadow-[0_2px_0_0_#8f001d]"
                >
                  <YoutubeIcon className="size-5" />
                  Subscribe on YouTube
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
