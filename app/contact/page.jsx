import ContactHeroBanner from "@/components/ContactHero";
import ContactInfoSection from "@/components/ContactInfoSection";
import ContactMapSection from "@/components/ContactMapSection";
import ContactPageMapSection from "@/components/ContactPageMap";
import Footer from "@/components/Footer";

export default function ContactPage(){
    return(
        <main>
            <ContactHeroBanner />
            <ContactInfoSection />
            <ContactPageMapSection />
            <Footer />
        </main>
    )
}