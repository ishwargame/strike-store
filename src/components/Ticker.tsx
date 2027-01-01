import { BoltMark } from "./icons";

const ITEMS = ["Survival", "Minigames", "Bedwars", "PvP", "Java + Bedrock", "Season 1 live"];

function Row({ duplicate }: { duplicate: boolean }) {
  return (
    <ul aria-hidden={duplicate ? "true" : undefined} className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <li
          key={item}
          className="font-display flex items-center gap-7 px-7 text-sm font-bold tracking-[0.26em] whitespace-nowrap uppercase sm:text-base"
        >
          {item}
          <BoltMark className="size-4 text-night/70" />
        </li>
      ))}
    </ul>
  );
}

/** Scrolling ticker strip between the hero and the how-to-join section. */
export function Ticker() {
  return (
    <div
      role="marquee"
      aria-label="Game modes: Survival, Minigames, Bedwars, PvP. Java and Bedrock. Season 1 live."
      className="relative overflow-hidden border-y border-bolt-deep/70 bg-bolt py-3 text-night"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Row duplicate={false} />
        <Row duplicate />
      </div>
    </div>
  );
}
