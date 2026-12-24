import AppointmentSection from "@/components/AppointmentSection";
import CredentialsAndExperience from "@/components/CredentialsAndExperience";
import EmergencyBannerSection from "@/components/EmergencyBannerSection";
import ExperiencedDentists from "@/components/ExperiencedDentists";
import ExpertTreatments from "@/components/ExpertTreatments";
import Footer from "@/components/Footer";
import HomeBanner from "@/components/Homepagebanner";
import LatestBlogsSection from "@/components/LatestBlogsSection";
import OralHealthcareInfoSection from "@/components/OralHealthcareInfoSection";
import ReviewsSection from "@/components/ReviewsSection";
import ServicesAndAbout from "@/components/ServicesAndAbout";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import { Video } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-[100vh] w-full">
      <HomeBanner />
      <ServicesAndAbout/>
      <ExpertTreatments />
      <ExperiencedDentists />
      <CredentialsAndExperience />
      <WhyChooseUs />
      <AppointmentSection />
      <ReviewsSection />
      <LatestBlogsSection />
      <VideoTestimonialsSection />
      <OralHealthcareInfoSection />
      <EmergencyBannerSection />
      <Footer />
    </main>
  );
}
