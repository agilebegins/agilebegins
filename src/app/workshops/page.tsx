import type { Metadata } from "next";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import Ticker from "@/components/home/Ticker";
import WorkshopsHero from "@/components/workshops/WorkshopsHero";
import WorkshopSprintsList from "@/components/workshops/WorkshopSprintsList";
import HowSprintsWork from "@/components/workshops/HowSprintsWork";
import OpenSourceArchive from "@/components/workshops/OpenSourceArchive";
import HostSprintCallout from "@/components/workshops/HostSprintCallout";
import { jamService } from "@/services/jamService";

export const metadata: Metadata = {
  title: "Workshops",
  description: "Practical live workshops that turn learning into building.",
};

export const dynamic = "force-dynamic";

export default async function WorkshopsPage() {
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
