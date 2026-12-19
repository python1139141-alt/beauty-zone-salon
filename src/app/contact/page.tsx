import type { Metadata } from "next";
import { salon, whatsappLink } from "@/data/salon";
import { WhatsAppIcon } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: `Contact | ${salon.name} Abbottabad`,
  description: `Contact ${salon.name}, ${salon.address}. Phone and WhatsApp: ${salon.phoneDisplay}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Visit or message us</h1>
          <p>We reply fastest on WhatsApp — send your wedding date and the look you want.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div className="card">
            <h3>📍 Address</h3>
            <p>{salon.address}</p>
            <a className="more" href={salon.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions on Google Maps →</a>
          </div>
          <div className="card">
            <h3>📞 Phone &amp; WhatsApp</h3>
            <p><a href={`tel:${salon.phoneHref}`} style={{ fontWeight: 700 }}>{salon.phoneDisplay}</a></p>
            <a className="btn btn-rose" href={whatsappLink()} target="_blank" rel="noopener noreferrer" style={{ justifyContent: "center" }}><WhatsAppIcon /> Chat on WhatsApp</a>
          </div>
          <div className="card">
            <h3>🕐 Opening Hours</h3>
            <ul className="timings">
              {salon.timings.map((t) => <li key={t.day}><span>{t.day}</span><b>{t.hours}</b></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
