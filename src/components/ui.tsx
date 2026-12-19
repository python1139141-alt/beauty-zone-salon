import Link from "next/link";
import { salon, whatsappLink, type Service } from "@/data/salon";
import { WhatsAppIcon } from "./BookingForm";

export function OfferBanner() {
  if (!salon.showOffer) return null;
  return (
    <div className="offer"><strong>{salon.offerTitle}</strong> — coming soon. <a href={whatsappLink("Hello Beauty Zone Salon, I want to reserve a slot for the New Year 50% off offer. Please share details.")} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>Reserve your slot on WhatsApp</a></div>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="card">
      <h3>{s.name}</h3>
      <p>{s.short}</p>
      <span className="price">{s.price}</span>
      <Link className="more" href={`/services/${s.slug}`}>View details →</Link>
    </article>
  );
}

export function OfferBand() {
  if (!salon.showOffer) return null;
  return (
    <section className="section">
      <div className="container">
        <div className="offer-band">
          <p className="eyebrow" style={{ color: "var(--gold-soft)" }}>Limited time</p>
          <h2>New Year Special — <span className="big">50% OFF</span> on all services</h2>
          <p>{salon.offerText}</p>
          <a className="btn" href={whatsappLink("Hello Beauty Zone Salon, I want to reserve a slot for the New Year 50% off offer. Please share details.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Reserve on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function Ornament() {
  return <div className="ornament" aria-hidden="true">✦</div>;
}
