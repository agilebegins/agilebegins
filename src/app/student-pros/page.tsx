import type { Metadata } from "next";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import Hero from "@/components/student-pros/Hero";
import HowToJoin from "@/components/student-pros/HowToJoin";
import MarqueeDivider from "@/components/student-pros/MarqueeDivider";
import WorkshopsGuide from "@/components/student-pros/WorkshopsGuide";
import PeerChannels from "@/components/student-pros/PeerChannels";
import Leadership from "@/components/student-pros/Leadership";
import StudentBenefits from "@/components/student-pros/StudentBenefits";
import FinalCta from "@/components/student-pros/FinalCta";

export const metadata: Metadata = {
  title: "Student Pros",
  description:
    "Everything you need to know about joining AgileBegins, building alongside peers, and shipping working software.",
};

/**
 * GET /student-pros — public onboarding & participation playbook for students.
 *
 * Shell matches the other public routes: shared Navbar + Footer, with the
 * page-specific content broken into presentational section components under
 * `src/components/student-pros/`. All styling uses the design-system tokens
 * defined in `src/app/globals.css` (brand-blue / brand-lime / ink / surface-*
 * / on-surface-*, space-*, gutter, font-display-hero, etc.) so the page stays
 * consistent with the rest of the app instead of inventing new values.
 */
export default function StudentProsPage() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-[7.25rem] bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <Hero />
          <HowToJoin />
          <MarqueeDivider />
          <WorkshopsGuide />
          <PeerChannels />
          <Leadership />
          <StudentBenefits />
          <FinalCta />
        </div>
      </main>
      <Footer />
    </>
  );
}
