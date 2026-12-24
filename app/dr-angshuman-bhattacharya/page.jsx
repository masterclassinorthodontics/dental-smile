import ContactMapSection from "@/components/ContactMapSection";
import DoctorBioAndBlogsSection from "@/components/DoctorBioAndBlogsSection";
import DrAngshumanBhattacharya from "@/components/DrAngshumanBhattacharyaHero";
import Footer from "@/components/Footer";
import KnowYourDoctorSection from "@/components/Knowyourdoctor";

export default function DrAngshumanBhattacharyapage() {
  return (
    <main>
      <DrAngshumanBhattacharya />
      <KnowYourDoctorSection />
      <DoctorBioAndBlogsSection />
      <ContactMapSection />
      <Footer />
    </main>
  );
}