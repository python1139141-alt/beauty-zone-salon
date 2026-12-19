import type { Metadata } from "next";
import { salon, services } from "@/data/salon";
import { ServiceCard, OfferBand } from "@/components/ui";

export const metadata: Metadata = {
  title: `Services & Packages | ${salon.name} Abbottabad`,
  description: "Bridal, engagement, mehndi, barat, walima and party makeup, HD makeup, bridal hairstyling, hair, skin, nails and aesthetics at Beauty Zone Salon, Mandian, Abbottabad.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Services &amp; Packages</p>
          <h1>Choose your look</h1>
          <p>Every service below can be booked on WhatsApp in one tap. Package prices are confirmed on chat — or see the full price list once it is published here.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>
      <OfferBand />
    </>
  );
}
