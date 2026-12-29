import FacultyBioSection from "@/components/FacultyBioSection";
import Footer from "@/components/Footer";
import OrthodonticFinishingCourseInfoSection from "@/components/OrthodonticFinishingCourseInfo";
import OrthodonticFinishingHeroSection from "@/components/OrthodonticFinishingHero";
import OrthodonticFinishingImageCaraouselSection from "@/components/OrthodonticFinishingImageCaraousel";
import OrthodonticVideoTestimonialsSection from "@/components/OrthodontistFinishingVideoTestimonial";

export default function OrthodonticFinishingPage(){
    return(
        <main>
            <OrthodonticFinishingHeroSection />
            <OrthodonticFinishingCourseInfoSection />
            <OrthodonticVideoTestimonialsSection />
            <OrthodonticFinishingImageCaraouselSection />
            <FacultyBioSection />
            <Footer />
        </main>
    )
}