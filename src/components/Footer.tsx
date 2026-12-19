import Link from "next/link";
import { salon, services, whatsappLink } from "@/data/salon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>{salon.name}</h3>
            <p>{salon.tagline}</p>
            <p style={{ marginTop: 10 }}>{salon.address}</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{services.slice(0, 6).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><Link href="/services">All Services &amp; Packages</Link></li>
              <li><Link href="/appointment">Book Appointment</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3>Book on WhatsApp</h3>
            <ul>
              <li><a href={`tel:${salon.phoneHref}`}>{salon.phoneDisplay}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
              <li><a href={salon.mapsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} {salon.name}, {salon.city}. All rights reserved.</div>
      </div>
    </footer>
  );
}
