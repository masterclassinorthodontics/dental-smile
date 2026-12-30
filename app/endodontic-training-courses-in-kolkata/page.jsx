import EndodonticConceptsAlternatingSection from "@/components/EndodonticConceptsAlternatingSection";
import EndodonticCoursesTestimonialsSection from "@/components/EndodonticCoursesTestimonialsSection";
import EndodonticTrainingHeroSection from "@/components/EndodonticTrainingHero";
import EndodonticTrainingWorkshopSection from "@/components/EndodonticTrainingWorkshopSection";
import Footer from "@/components/Footer";

export default function EndodonticTrainingPage(){
    return(
        <main>
            <EndodonticTrainingHeroSection />
            <EndodonticTrainingWorkshopSection />
            <EndodonticConceptsAlternatingSection />
            <EndodonticCoursesTestimonialsSection />
            <Footer />
        </main>
    )
}