import DentalMedicalTourismHeroSection from "@/components/DentalMedicalTourismHero";
import DentalTourismInfoSection from "@/components/DentalMedicalTourismInfo";
import Footer from "@/components/Footer";

export default function DentalMedicalPage(){
    return(
        <main>
            <DentalMedicalTourismHeroSection />
            <DentalTourismInfoSection />
            <Footer />
        </main>
    )
}