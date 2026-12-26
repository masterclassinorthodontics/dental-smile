import BookClearAlignerSection from "@/components/BookClearAlignerSection";
import ClearAlignerCostBenefitsSection from "@/components/ClearAlignerCostBenefitsSection";
import ClearAlignerDetailSection from "@/components/ClearAlignerDetailSection";
import ClearAlignerHeroSection from "@/components/ClearAlignerHeroSection";
import DentalBlogsSection from "@/components/DentalBlogsSection";
import Footer from "@/components/Footer";

export default function clearalignerkolkatasection(){
    return(
        <main>
            <ClearAlignerHeroSection />
            <ClearAlignerDetailSection />
            <ClearAlignerCostBenefitsSection />
            <BookClearAlignerSection />
            <DentalBlogsSection />
            <Footer />
        </main>
    )
}