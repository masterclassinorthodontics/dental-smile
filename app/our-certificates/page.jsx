import CertificatesGallerySection from "@/components/CertificatesGallerySection";
import CertificatesHeroBanner from "@/components/CertificatesHeroBanner";
import Footer from "@/components/Footer";

export default function OurCertificatesPage() {
    return (
        <main>  
            <CertificatesHeroBanner/>
            <CertificatesGallerySection />
            <Footer />
        </main>
    );
}