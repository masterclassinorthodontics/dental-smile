import Footer from "@/components/Footer";
import OrthognathicSurgeryHeroSection from "@/components/OrthognathicSurgeryHero";
import OrthognathicSurgeryInfoSection from "@/components/OrthognathicSurgeryInfoSection";
import StartJourneyFormSection from "@/components/StartJourneyForm";

export default function Orthognathicsurgerykolkatapage(){
    return(
        <main>
            <OrthognathicSurgeryHeroSection />
            <OrthognathicSurgeryInfoSection />
            <StartJourneyFormSection />
            <Footer />
        </main>
    )
}