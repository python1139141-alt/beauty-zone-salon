import type { Metadata } from "next";
import { Playfair_Display, Jost, Great_Vibes } from "next/font/google";
import { salon, whatsappLink } from "@/data/salon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OfferBanner } from "@/components/ui";
import { WhatsAppIcon } from "@/components/BookingForm";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Jost({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });
const script = Great_Vibes({ subsets: ["latin"], variable: "--font-script", weight: ["400"] });

export const metadata: Metadata = {
  title: `${salon.name} | Bridal Makeup Salon in Mandian, Abbottabad`,
  description: `${salon.name}, ${salon.address}. Bridal, engagement, mehndi, barat, walima and party makeup, HD makeup, bridal hairstyling, hair, skin and nails. Book on WhatsApp: ${salon.phoneDisplay}.`,
  keywords: ["bridal makeup Abbottabad", "beauty salon Mandian", "Beauty Zone Salon", "mehndi barat walima makeup Abbottabad", "ladies salon Abbottabad"],
  openGraph: {
    title: `${salon.name} | Bridal Makeup Salon in Abbottabad`,
    description: `Luxury bridal and party makeup in Mandian, Abbottabad. Book on WhatsApp: ${salon.phoneDisplay}.`,
    type: "website", locale: "en_PK",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable}`}>
      <body>
        <OfferBanner />
        <Header />
        <main>{children}</main>
        <Footer />
        <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Book on WhatsApp">
          <WhatsAppIcon className="icon icon-lg" /><span>Book Appointment</span>
        </a>
      </body>
    </html>
  );
}
