import Link from "next/link";
import { salon, services, whatsappLink } from "@/data/salon";
import { ServiceCard, OfferBand, Ornament } from "@/components/ui";
import { WhatsAppIcon } from "@/components/BookingForm";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Bridal &amp; Party Makeup · Mandian, Abbottabad</p>
            <h1>{salon.heroTitleStart} <span className="accent">{salon.heroTitleAccent}</span></h1>
            <p>{salon.heroText}</p>
            <div className="hero-cta">
              <Link className="btn btn-rose" href="/appointment">Book Your Date</Link>
              <Link className="btn btn-ghost" href="/services">See Services &amp; Packages</Link>
            </div>
            <div className="hero-meta">
              <span>📍 {salon.addressShort}</span>
              <span>📞 {salon.phoneDisplay}</span>
            </div>
          </div>
          <div className="arch">
            <div className="script">Beauty Zone</div>
            <h3>Mehndi · Barat · Walima</h3>
            <p>Your complete wedding look planned in one place — makeup, hairstyling, skin, hair and nails, booked in one WhatsApp message.</p>
            <div className="ornament">✦</div>
            <p className="price-note">NEW YEAR SPECIAL — 50% OFF COMING SOON</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our Services</p>
            <h2>Looks for every occasion</h2>
            <p>From the first engagement glow to the walima reception — plus everyday hair, skin and nail care.</p>
          </div>
          <div className="grid">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>

      <OfferBand />

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why Beauty Zone</p>
            <h2>Everything a bride needs, one salon</h2>
          </div>
          <div className="why-grid">
            {salon.whyUs.map((w) => (
              <div className="why" key={w.title}><h3>{w.title}</h3><p>{w.text}</p></div>
            ))}
          </div>
          <Ornament />
          <div style={{ textAlign: "center" }}>
            <a className="btn btn-rose" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Chat on WhatsApp — {salon.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
