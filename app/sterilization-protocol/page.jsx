import Footer from "@/components/Footer";
import SterilizationProtocolBannerSection from "@/components/Sterilizationprotocolbanner";
import SterilizationProtocolInfoSection from "@/components/SterilizationProtocolInfo";

export default function SterilizationPage() {
  return (
    <main>
      <SterilizationProtocolBannerSection />
      <SterilizationProtocolInfoSection />
      <Footer />
    </main>
  );
}
