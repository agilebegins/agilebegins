import type { Metadata } from "next";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import Ticker from "@/components/home/Ticker";
import WorkshopsHero from "@/components/jams-sessions/WorkshopsHero";
import WorkshopSprintsList from "@/components/jams-sessions/WorkshopSprintsList";
import HowSprintsWork from "@/components/jams-sessions/HowSprintsWork";
import OpenSourceArchive from "@/components/jams-sessions/OpenSourceArchive";
import HostSprintCallout from "@/components/jams-sessions/HostSprintCallout";
import { jamService } from "@/services/jamService";

export const metadata: Metadata = {
  title: "Jams & Sessions",
  description: "Practical live jams and peer sessions that turn learning into building.",
};

export const dynamic = "force-dynamic";

export default async function JamsSessionsPage() {
  const jams = await jamService.listPublic();
  return (
    <>
      <Navbar />
      <main className="w-full pt-[7.5rem] bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <WorkshopsHero featuredJam={jams[0]} />
          <Ticker />
          <WorkshopSprintsList jams={jams} />
          <HowSprintsWork />
          <OpenSourceArchive />
          <HostSprintCallout />
        </div>
      </main>
      <Footer />
    </>
  );
}