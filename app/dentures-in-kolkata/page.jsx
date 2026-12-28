import DentureKolkataInfoSection from "@/components/DentureKolkataInfo";
import DenturesKolkataHeroSection from "@/components/DenturesKolkataHero";
import Footer from "@/components/Footer";

export default function DenturePage(){
    return(
        <main>
            <DenturesKolkataHeroSection />
            <DentureKolkataInfoSection />
            <Footer />
        </main>
    )
}