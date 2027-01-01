export const SITE = {
  name: "Strike Network",
  discord: "https://discord.com/invite/H6c987mPr2",
  discordInviteCode: "H6c987mPr2",
  youtube: "https://www.youtube.com/@isugamingop",
  youtubePlaylistId: "UULVZqeiCxs7yLobGcPOsC-7Rg",
  youtubeChannelName: "isu Gaming",
} as const;

export const SERVER = {
  host: "play.strikenetwork.fun",
  javaPort: 19219,
  bedrockPort: 19195,
  javaAddress: "play.strikenetwork.fun:19219",
  bedrockAddress: "play.strikenetwork.fun",
  version: "Java 1.7.2 – 26.4",
  modes: ["Survival", "Minigames", "Bedwars", "PvP"],
} as const;

export type Rank = {
  name: string;
  priceInr: number;
  priceUsd: string;
  color: string;
  tagline: string;
  perks: string[];
  popular?: boolean;
};

export const RANKS: Rank[] = [
  {
    name: "Adventurer",
    priceInr: 29,
    priceUsd: "0.33",
    color: "#ffff55",
    tagline: "The first step into the storm.",
    perks: ["Coloured chat tag", "2 extra /home", "5% shop discount", "Weekly Adventurer kit"],
  },
  {
    name: "Knight",
    priceInr: 59,
    priceUsd: "0.67",
    color: "#55ff55",
    tagline: "Hold your ground.",
    perks: ["Everything in Adventurer", "4 extra /home", "/hat and /nick", "10% shop discount"],
  },
  {
    name: "Champion",
    priceInr: 99,
    priceUsd: "1.12",
    color: "#ffaa00",
    tagline: "Built for the grind.",
    perks: ["Everything in Knight", "6 extra /home", "/feed and /workbench", "Particle trail cosmetic"],
    popular: true,
  },
  {
    name: "Hero",
    priceInr: 129,
    priceUsd: "1.46",
    color: "#ff5555",
    tagline: "A name the server remembers.",
    perks: ["Everything in Champion", "8 extra /home", "/enderchest and /repair", "Glowing name"],
  },
  {
    name: "Mythic",
    priceInr: 199,
    priceUsd: "2.25",
    color: "#ff55ff",
    tagline: "Legends in the making.",
    perks: ["Everything in Hero", "12 extra /home", "/fly in the lobby", "Monthly loot crate"],
  },
  {
    name: "Legend",
    priceInr: 299,
    priceUsd: "3.38",
    color: "#55ffff",
    tagline: "Top of the leaderboard.",
    perks: ["Everything in Mythic", "20 extra /home", "Custom join message", "Legend-only events"],
  },
];

export type BoardCategory = {
  title: string;
  unit: string;
  rows: [string, number][];
};

/**
 * Fallback snapshot, refreshed from the live AjLeaderboards tables on 1 Jan 2027.
 * It seeds the board instantly and keeps the demo feed alive when the PHP
 * endpoint is unreachable — the live endpoint always replaces it.
 */
export const BOARD: BoardCategory[] = [
  {
    title: "Top Kills",
    unit: "kills",
    rows: [
      ["isuPlayz", 10],
      ["Thunder_Lord0", 10],
      ["MockFox3829", 4],
      ["hdhdheu", 3],
      ["paganmin", 1],
      ["original_og2019", 1],
      ["anshsharma01", 1],
      ["ireyyboii", 1],
      ["infernoo", 1],
      ["jhatuop", 1],
    ],
  },
  {
    title: "Top Money",
    unit: "coins",
    rows: [
      ["paganmin", 685954],
      ["babu", 296938],
      ["infernoo", 140195],
      ["AAYAN_98", 139239],
      ["isuPlayz", 131008],
      ["saiymon_09", 127601],
      ["wanted9230", 114068],
      ["Its_Zero90", 57653],
      ["PE_Bhavygaming44", 51358],
      ["itspredatormc1", 50046],
    ],
  },
  {
    title: "Top Playtime",
    unit: "hours",
    rows: [
      ["saiymon_09", 18],
      ["isuPlayz", 17],
      ["infernoo", 6],
      ["wanted9230", 4],
      ["ireyyboii", 4],
      ["AAYAN_98", 3],
      ["justsv86", 3],
      ["anshsharma01", 2],
      ["babu", 2],
      ["aadu", 2],
    ],
  },
  {
    title: "Most Deaths",
    unit: "deaths",
    rows: [
      ["isuPlayz", 13],
      ["DARKNESGAMERYT", 12],
      ["P4power", 11],
      ["saiymon_09", 6],
      ["wanted9230", 5],
      ["hdhdheu", 5],
      ["aadu", 5],
      ["ireyyboii", 4],
      ["jhatuop", 4],
      ["Ayu74u", 4],
    ],
  },
];

export const BOARD_UPDATED = "1 January 2027";

/**
 * Live leaderboard endpoint, polled every 60 seconds.
 *
 * Defaults to the same-origin `leaderboard.php` (see `server/leaderboard.php`)
 * which reads the AjLeaderboards tables. If the static site is hosted on a
 * different domain than the PHP file, build with:
 *
 *   VITE_LEADERBOARD_ENDPOINT="https://php-host.example/leaderboard.php" npm run build
 *
 * Expected JSON: { "Top Kills": [["name", 12], ...], "Top Money": [[...]], ... }
 * Without a reachable endpoint the section runs an auto-updating demo feed
 * built from the snapshot above.
 */
const configuredEndpoint = (import.meta.env.VITE_LEADERBOARD_ENDPOINT ?? "").trim();
export const LEADERBOARD_ENDPOINT: string = configuredEndpoint || "leaderboard.php";

/** Short label for the endpoint, used in the leaderboard status line. */
export const LEADERBOARD_ENDPOINT_LABEL: string =
  LEADERBOARD_ENDPOINT.split("?")[0].split("/").filter(Boolean).pop() || LEADERBOARD_ENDPOINT;

export const numberFormat = new Intl.NumberFormat("en-IN");

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

export const NAV_LINKS = [
  { id: "top", label: "Home", href: "#top" },
  { id: "join", label: "Join", href: "#join" },
  { id: "store", label: "Store", href: "#store" },
  { id: "leaderboard", label: "Leaderboard", href: "#leaderboard" },
  { id: "discord", label: "Discord", href: "#discord" },
  { id: "youtube", label: "YouTube", href: "#youtube" },
] as const;
