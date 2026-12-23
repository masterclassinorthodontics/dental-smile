import AppointmentSection from "@/components/AppointmentSection";
import CredentialsAndExperience from "@/components/CredentialsAndExperience";
import ExperiencedDentists from "@/components/ExperiencedDentists";
import ExpertTreatments from "@/components/ExpertTreatments";
import HomeBanner from "@/components/Homepagebanner";
import ServicesAndAbout from "@/components/ServicesAndAbout";
import WhyChooseUs from "@/components/WhyChooseUs";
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
    </main>
  );
}
