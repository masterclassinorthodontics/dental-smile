import Footer from "@/components/Footer";
import GalleryHeroBanner from "@/components/GalleryBanner";
import GalleryImageSection from "@/components/GalleryImagesection";

export default function GalleryPage() {
    return (
        <main>  
            <GalleryHeroBanner />
            <GalleryImageSection />
            <Footer />
        </main>
    );
}