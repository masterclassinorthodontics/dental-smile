import DentalBracesKolkataHeroSection from "@/components/DentalBracesKolkataHero";
import DentalBracesKolkataInfoSection from "@/components/DentalBracesKolkataInfoSection";
import DentalBracesWhyChooseSection from "@/components/DentalBracesWhyChooseSection";
import Footer from "@/components/Footer";
import ReachOutSection from "@/components/ReachOutSection";

export default function BestDentalBracesKolkataSection(){
    return(
        <main>
            <DentalBracesKolkataHeroSection />
            <DentalBracesKolkataInfoSection />
            <DentalBracesWhyChooseSection />
            <ReachOutSection />
            <Footer />
        </main>
    )
}