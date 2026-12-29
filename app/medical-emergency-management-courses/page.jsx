import Footer from "@/components/Footer";
import MedicalEmergencyCourseSection from "@/components/MedicalEmergencyCourse";
import MedicalEmergencyManagementHeroSection from "@/components/MedicalEmergencyManagementHero";
import MedicalEmergencyWhoWeAreSection from "@/components/MedicalEmergencyWhoWeAreSection";

export default function MedicalEmergencyPage(){
    return(
        <main>
            <MedicalEmergencyManagementHeroSection />
            <MedicalEmergencyCourseSection />
            <MedicalEmergencyWhoWeAreSection />
            <Footer />
        </main>
    )
}