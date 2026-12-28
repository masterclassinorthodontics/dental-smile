import BestRootCanaltHeroSection from "@/components/BestRootCanalTreatmentHero";
import Footer from "@/components/Footer";
import RootCanalConsultationSection from "@/components/RootCanalConsultantForm";
import RootCanalContactSection from "@/components/RootCanalContactSection";
import RootCanalInfoSection from "@/components/RootCanalInfo";

export default function BestRootCanalTreatmentPage(){
    return(
        <main>
            <BestRootCanaltHeroSection />
            <RootCanalInfoSection />
            <RootCanalConsultationSection />
            <RootCanalContactSection />
            <Footer />
        </main>
    )
}