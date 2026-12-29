import Footer from "@/components/Footer";
import ImplantologyCourseHeroSection from "@/components/ImplantologyCourseHero";
import ImplantologyCourseInfoSection from "@/components/ImplantologyCourseInfo";
import ImplantologyCourseOverviewSection from "@/components/ImplantologyCourseOverview";
import ImplantologyPhotoCarouselSection from "@/components/ImplantologyPhotoCarouselSection";
import ImplantologyTrainingVideoSection from "@/components/ImplantologyTrainingVideo";

export default function ImplantologyCoursePage(){
    return(
        <main>
            <ImplantologyCourseHeroSection />
            <ImplantologyCourseOverviewSection />
            <ImplantologyCourseInfoSection />
            <ImplantologyTrainingVideoSection />
            <ImplantologyPhotoCarouselSection />
            <Footer />
        </main>
    )
}