import Footer from "@/components/Footer";
import OralMedicineHeroSection from "@/components/OralMedicineHero";
import OralMedicineInfoSection from "@/components/OralMedicineInfo";
import ReachOutSection from "@/components/ReachOutSection";

export default function OralMedicinePage(){
    return(
        <main>
            <OralMedicineHeroSection />
            <OralMedicineInfoSection />
            <ReachOutSection />
            <Footer />
        </main>
    )
}