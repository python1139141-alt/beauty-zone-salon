import type { Metadata } from "next";
import Link from "next/link";
import { salon, faqs } from "@/data/salon";

export const metadata: Metadata = {
  title: `FAQ | ${salon.name} Abbottabad`,
  description: `Frequently asked questions about bridal makeup, booking and offers at ${salon.name}, Mandian, Abbottabad.`,
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">FAQ</p>
          <h1>Questions, answered</h1>
          <p>Anything else on your mind? Message us on WhatsApp at {salon.phoneDisplay}.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link className="btn btn-rose" href="/appointment">Book Your Appointment</Link>
          </div>
        </div>
      </section>
    </>
  );
}
