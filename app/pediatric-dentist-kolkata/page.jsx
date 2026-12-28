import FillTheFormSection from "@/components/FillTheFormSection";
import Footer from "@/components/Footer";
import PaediatricDentistryInfoSection from "@/components/PaediatricDentistryInfoSection";
import PediatricBeforeAfterSection from "@/components/PediatricBeforeAfterSection";
import PediatricDentistHeroSection from "@/components/PediatricDentist";

export default function PediatricChildDentistPage(){
    return(
        <main>
            <PediatricDentistHeroSection />
            <PaediatricDentistryInfoSection />
            <FillTheFormSection />
            <PediatricBeforeAfterSection />
            <Footer />
        </main>
    )
}