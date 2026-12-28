import Footer from "@/components/Footer";
import TeethStainAppointmentSection from "@/components/TeethStainAppointmentMap";
import TeethStainRemovalHeroSection from "@/components/TeethStainRemovalHero";
import TeethStainRemovalInfoSection from "@/components/TeethStainRemovalInfo";

export default function TeethStainRemovalPage(){
    return(
        <main>
            <TeethStainRemovalHeroSection />
            <TeethStainRemovalInfoSection />
            <TeethStainAppointmentSection />
            <Footer />
        </main>
    )
}