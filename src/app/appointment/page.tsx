import type { Metadata } from "next";
import { salon } from "@/data/salon";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: `Book Appointment | ${salon.name} Abbottabad`,
  description: `Book bridal or party makeup at ${salon.name}, Mandian, Abbottabad. Pick your service and date — your booking opens in WhatsApp.`,
};

export default function AppointmentPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Book Appointment</p>
          <h1>Reserve your date</h1>
          <p>Choose your service and preferred date. Your booking request opens in WhatsApp, already written — just press send and we will confirm your slot.</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <BookingForm />
          <p style={{ textAlign: "center", marginTop: 22, color: "var(--muted)" }}>
            Prefer to talk first? Call or WhatsApp us on <a href={`tel:${salon.phoneHref}`} style={{ fontWeight: 700, color: "var(--maroon-2)" }}>{salon.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
