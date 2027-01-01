import { DiscordSection } from "@/components/DiscordSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JoinSection } from "@/components/JoinSection";
import { LeaderboardSection } from "@/components/LeaderboardSection";
import { Navbar } from "@/components/Navbar";
import { StoreSection } from "@/components/StoreSection";
import { Ticker } from "@/components/Ticker";
import { YoutubeSection } from "@/components/YoutubeSection";
import { useServerStatus } from "@/hooks/useServerStatus";

export default function App() {
  const status = useServerStatus();

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-night-deep antialiased">
      <a
        href="#join"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-bolt focus:px-4 focus:py-2 focus:font-semibold focus:text-night"
      >
        Skip to how to join
      </a>

      <Navbar />

      <main>
        <Hero status={status} />
        <Ticker />
        <JoinSection />
        <StoreSection />
        <LeaderboardSection />
        <DiscordSection status={status} />
        <YoutubeSection />
      </main>

      <Footer status={status} />
    </div>
  );
}
