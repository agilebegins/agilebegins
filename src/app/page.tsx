
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import Ticker from "@/components/home/Ticker";
import FourPillars from "@/components/home/FourPillars";
import MissionSheet from "@/components/home/MissionSheet";
import ActionPlan from "@/components/home/ActionPlan";
import ImpactBanner from "@/components/home/ImpactBanner";
import GetInvolved from "@/components/home/GetInvolved";
import MakerStories from "@/components/home/MakerStories";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import Footer from "@/components/home/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-[7.25rem] bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <Hero />
          {/* <Ticker /> */}
          <FourPillars />
          <MissionSheet />
          <ActionPlan />
          <ImpactBanner />
          <GetInvolved />
          {/* <MakerStories /> */}
          <UpcomingEvents />
        </div>
      </main>
      <Footer />
    </>
  );
}
