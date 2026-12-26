import { Poppins } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import AppointmentModalTrigger from "@/components/AppointmentModalTrigger";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Mission Smile",
  description: "Orthodontics, implants, and dental care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased">
        <SiteHeader />
        <AppointmentModalTrigger />
        <main>{children}</main>
      </body>
    </html>
  );
}
