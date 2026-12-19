import type { Metadata } from "next";
import Link from "next/link";
import { salon } from "@/data/salon";
import { Ornament } from "@/components/ui";

export const metadata: Metadata = {
  title: `About Us | ${salon.name} Abbottabad`,
  description: `About ${salon.name}, bridal and party makeup salon at ${salon.address}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About Us</p>
          <h1>{salon.aboutTitle}</h1>
          <p>{salon.tagline} — {salon.addressShort}</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 780 }}>
          {salon.aboutText.map((p, i) => <p key={i} style={{ color: "var(--muted)", marginBottom: 18, fontSize: "1.05rem" }}>{p}</p>)}
          <Ornament />
          <div className="why-grid">
            {salon.whyUs.map((w) => <div className="why" key={w.title}><h3>{w.title}</h3><p>{w.text}</p></div>)}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link className="btn btn-rose" href="/appointment">Book Your Appointment</Link>
          </div>
        </div>
      </section>
    </>
  );
}
