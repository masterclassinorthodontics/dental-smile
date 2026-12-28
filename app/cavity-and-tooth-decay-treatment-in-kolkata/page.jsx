import CavityToothDecayHeroSection from "@/components/CavityToothDecayHero";
import CavityToothDecayInfoSection from "@/components/CavityToothDecayInfo";
import Footer from "@/components/Footer";
import TeethStainAppointmentSection from "@/components/TeethStainAppointmentMap";

export default function CavityToothDecayPage(){
    return(
        <main>
            <CavityToothDecayHeroSection />
            <CavityToothDecayInfoSection />
            <TeethStainAppointmentSection />
            <Footer />
        </main>
    )
}