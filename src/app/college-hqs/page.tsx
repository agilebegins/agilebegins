import type { Metadata } from "next";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import CampusHQExperience from "@/components/college-hqs/CampusHQExperience";
import { getSessionUser } from "@/middlewares/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Campus HQs",
  description:
    "Find your campus community and discover colleges in the AgileBegins directory.",
};

export default async function CollegeHQsPage() {
  const user = await getSessionUser();
  const campus = user?.collegeName?.trim()
    ? {
        name: user.collegeName,
        aisheCode: user.collegeAisheCode ?? "",
        isVerifiedCollege: user.isVerifiedCollege === true,
      }
    : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen w-full bg-surface pt-[7.5rem]">
        <CampusHQExperience
          campus={campus}
          isAuthenticated={Boolean(user)}
        />
      </main>
      <Footer />
    </>
  );
}
