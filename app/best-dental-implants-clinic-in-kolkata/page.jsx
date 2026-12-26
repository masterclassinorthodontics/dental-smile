import BookDentalImplantFormSection from "@/components/BookDentalImplantForm";
import DentalImplantHeroSection from "@/components/DentalImplantHero";
import DentalImplantsInfoSection from "@/components/DentalImplantsInfoSection";
import Footer from "@/components/Footer";

export default function DentalImplantsPage(){
    return(
        <main>
            <DentalImplantHeroSection />
            <DentalImplantsInfoSection />
            <BookDentalImplantFormSection />
            <Footer />
        </main>
    )
}