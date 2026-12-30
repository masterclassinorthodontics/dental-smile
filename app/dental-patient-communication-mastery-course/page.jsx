import FacultyBioDetailedSection from "@/components/FacultyBioDetailedSection";
import Footer from "@/components/Footer";
import PaediatricDentistryInfoSection from "@/components/PaediatricDentistryInfoSection";
import PatientCommunicationHeroSection from "@/components/PatientCommunicationHero";
import PatientCommunicationInfoSection from "@/components/PatientCommunicationInfo";
import ReachOutSection from "@/components/ReachOutSection";

export default function PatientCommunicationPage(){
    return(
        <main>
            <PatientCommunicationHeroSection />
            <PatientCommunicationInfoSection />
            <ReachOutSection />
            <FacultyBioDetailedSection />
            <Footer />
        </main>
    )
}