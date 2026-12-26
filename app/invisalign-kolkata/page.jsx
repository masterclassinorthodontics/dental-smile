import BookInvisalignSection from "@/components/BookInvisalignSection";
import Footer from "@/components/Footer";
import InvisalignKolkataDetailSection from "@/components/InvisalignKolkataDetailSection";
import InvisalignKolkataHeroSection from "@/components/InvisalignKolkataHerosection";

export default function InvisalignKolkata(){
    return(
        <main>
            <InvisalignKolkataHeroSection />
            <InvisalignKolkataDetailSection />
            <BookInvisalignSection />
            <Footer />
        </main>
    )
}