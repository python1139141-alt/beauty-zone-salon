import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { salon, services, serviceBySlug, whatsappLink } from "@/data/salon";
import { WhatsAppIcon } from "@/components/BookingForm";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return {
    title: `${s.name} in Abbottabad | ${salon.name}`,
    description: `${s.short} ${s.name} at ${salon.name}, ${salon.addressShort}. Book on WhatsApp: ${salon.phoneDisplay}.`,
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{salon.name} · Mandian, Abbottabad</p>
          <h1>{s.name}</h1>
          <p>{s.short}</p>
        </div>
      </section>
      <section className="container detail">
        <div>
          <h2 style={{ marginBottom: 14 }}>About this service</h2>
          <p>{s.description}</p>
          <h3 style={{ margin: "22px 0 6px" }}>What&apos;s included</h3>
          <ul className="includes">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          <h3 style={{ margin: "26px 0 12px" }}>You may also like</h3>
          <ul className="includes">
            {others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} style={{ fontWeight: 700, color: "var(--maroon-2)" }}>{o.name}</Link>&nbsp;— {o.short}</li>)}
          </ul>
        </div>
        <aside className="book-card">
          <h3>Book {s.name}</h3>
          <div className="book-row"><span>Price</span><b>{s.price}</b></div>
          <div className="book-row"><span>Duration</span><b>{s.duration}</b></div>
          <div className="book-row"><span>Location</span><b>{salon.addressShort}</b></div>
          <a className="btn btn-rose" href={whatsappLink(`Hello ${salon.name}, I would like to book ${s.name}. Please share the price and available dates.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Book on WhatsApp</a>
          <Link className="btn btn-ghost" href="/appointment" style={{ width: "100%", justifyContent: "center", marginTop: 12 }}>Pick a Date</Link>
        </aside>
      </section>
    </>
  );
}
