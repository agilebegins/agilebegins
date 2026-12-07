import type { Metadata } from "next";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import EditorialBanner from "@/components/college-hqs/EditorialBanner";
import PodiumDisplay from "@/components/college-hqs/PodiumDisplay";
import LeaderboardList from "@/components/college-hqs/LeaderboardList";
import OnboardingProtocol from "@/components/college-hqs/OnboardingProtocol";

export const metadata: Metadata = {
  title: "College Chapters Leaderboard",
  description:
    "Peer-led maker squads advancing agile development, live production coding, and rapid collaborative building across Kerala technical institutions.",
};

/**
 * GET /college-hqs — public college chapters leaderboard.
 *
 * Shell matches the other public routes: shared Navbar + Footer, with the
 * page-specific content broken into presentational section components under
 * `src/components/college-hqs/`. All styling uses the design-system tokens
 * defined in `src/app/globals.css`. Section icons use Lucide React
 * following the repo's `size`/`strokeWidth` convention.
 */
export default function CollegeHQsPage() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-[7.5rem] bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <EditorialBanner />
          <PodiumDisplay />
          <LeaderboardList />
          <OnboardingProtocol />
        </div>
      </main>
      <Footer />
    </>
  );
}
