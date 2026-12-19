/**
 * ============================================================
 *  SALON DATA — EDIT EVERYTHING HERE
 * ============================================================
 *  This is the ONLY file you need to change to update the
 *  whole website: salon name, phone, WhatsApp, address,
 *  timings, services, package prices, offer banner, about
 *  text and FAQs all live here. Every page reads from this
 *  file automatically.
 *
 *  Items marked [PLACEHOLDER] are sample fields — replace
 *  them with the salon's real prices, timings and details.
 *  Do not publish invented prices: fill in the real package
 *  prices here and they will appear across the whole site.
 * ============================================================
 */

export const salon = {
  name: "Beauty Zone Salon",
  tagline: "Makeup | Skin | Hair | Aesthetics",
  city: "Abbottabad",
  address: "Purana College Road, Rubani Plaza, Mandian, Abbottabad, Pakistan",
  addressShort: "Rubani Plaza, Mandian, Abbottabad",
  phoneDisplay: "0341 9563645",
  phoneHref: "+923419563645",
  /** WhatsApp number, international format WITHOUT "+" or spaces */
  whatsappNumber: "923419563645",
  whatsappDefaultMessage:
    "Hello Beauty Zone Salon, I would like to book an appointment. Please share the available slots.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Beauty+Zone+Salon+Rubani+Plaza+Mandian+Abbottabad",
  heroTitleStart: "Your dream bridal look",
  heroTitleAccent: "starts here.",
  heroText:
    "Luxury bridal and party makeup in Mandian, Abbottabad — bridal, engagement, mehndi, barat and walima looks, plus hair, skin, nails and aesthetics. See the services, pick your date, and book on WhatsApp in one tap.",
  /** Offer banner (as posted by the salon). Set showOffer to false to hide. */
  showOffer: true,
  offerTitle: "New Year Special — 50% OFF on all services",
  offerText: "Coming soon at Beauty Zone Salon, Mandian. Book your slot early on WhatsApp so your date is reserved.",
  /** Timings are not confirmed yet — replace placeholders with real hours */
  timings: [
    { day: "Monday – Saturday", hours: "[PLACEHOLDER — add opening hours]" },
    { day: "Sunday", hours: "[PLACEHOLDER — add opening hours]" },
  ],
  aboutTitle: "A ladies salon made for your special day",
  aboutText: [
    "Beauty Zone Salon, Rubani Plaza, Mandian, Abbottabad, specialises in bridal and party makeup — engagement, mehndi, barat and walima looks, HD makeup and bridal hairstyling — along with hair, skin, nail and aesthetic services under one roof.",
    "[PLACEHOLDER — add the salon's own story here: when it started, who the makeup artist is, her experience, and the products/brands used. Real details build a bride's trust far more than generic text.]",
  ],
  whyUs: [
    {
      title: "Complete bridal looks",
      text: "Mehndi, barat and walima makeup with hairstyling, so your whole wedding look is planned in one place.",
    },
    {
      title: "Makeup, skin, hair & nails",
      text: "Facials, hair treatments, nail care and aesthetic services alongside makeup — get ready from head to toe.",
    },
    {
      title: "Easy WhatsApp booking",
      text: "Pick your service and date on this page and your booking request opens directly in the salon's WhatsApp.",
    },
    {
      title: "In the heart of Mandian",
      text: "Purana College Road, Rubani Plaza, Mandian, Abbottabad — easy to reach for brides across the city.",
    },
  ],
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  includes: string[];
  /** Real package price — fill in before publishing */
  price: string;
  duration: string;
};

export const services: Service[] = [
  {
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    short: "The complete signature bridal look for your big day.",
    description:
      "A complete bridal look designed around your outfit, jewellery and the style you love — soft and natural or full glam. Your look is planned with you before the day so there are no surprises when it matters most.",
    includes: ["Makeup application", "Hairstyling", "Dupatta / veil setting", "[PLACEHOLDER — add what else is included, e.g. lashes, nail polish]"],
    price: "[PLACEHOLDER — add bridal package price]",
    duration: "[PLACEHOLDER — e.g. 2–3 hours]",
  },
  {
    slug: "engagement-makeup",
    name: "Engagement Makeup",
    short: "A fresh, glowing look for your engagement or nikkah.",
    description:
      "Soft glam that photographs beautifully and lasts through the whole event — perfect for engagement, nikkah and ring ceremonies.",
    includes: ["Makeup application", "Hairstyling", "[PLACEHOLDER — add inclusions]"],
    price: "[PLACEHOLDER — add price]",
    duration: "[PLACEHOLDER]",
  },
  {
    slug: "mehndi-makeup",
    name: "Mehndi Makeup",
    short: "Bright, colourful and full of life — just like the mehndi.",
    description:
      "A vibrant mehndi look with colour that pops in photos and makeup that stays fresh through singing, dancing and dholki fun.",
    includes: ["Makeup application", "Hairstyling", "[PLACEHOLDER — add inclusions]"],
    price: "[PLACEHOLDER — add price]",
    duration: "[PLACEHOLDER]",
  },
  {
    slug: "barat-makeup",
    name: "Barat Makeup",
    short: "The classic red bridal look, done to perfection.",
    description:
      "Your barat look — rich, elegant and long-lasting, matched to your lehenga and jewellery so you look flawless from the first photo to the rukhsati.",
    includes: ["Makeup application", "Hairstyling", "Dupatta setting", "[PLACEHOLDER — add inclusions]"],
    price: "[PLACEHOLDER — add price]",
    duration: "[PLACEHOLDER]",
  },
  {
    slug: "walima-makeup",
    name: "Walima Makeup",
    short: "Soft, elegant glam for your walima reception.",
    description:
      "A polished walima look — softer than barat, radiant in evening light and in every photograph with your guests.",
    includes: ["Makeup application", "Hairstyling", "[PLACEHOLDER — add inclusions]"],
    price: "[PLACEHOLDER — add price]",
    duration: "[PLACEHOLDER]",
  },
  {
    slug: "party-makeup",
    name: "Party Makeup",
    short: "Get party-ready for any occasion.",
    description:
      "Party makeup for guests, family members and special occasions — a polished look that suits your outfit and the event.",
    includes: ["Makeup application", "[PLACEHOLDER — add inclusions, e.g. hairstyling]"],
    price: "[PLACEHOLDER — add price]",
    duration: "[PLACEHOLDER]",
  },
  {
    slug: "hd-makeup",
    name: "HD Makeup",
    short: "High-definition finish that looks flawless on camera.",
    description:
      "HD makeup for brides and occasions where photography matters — a smooth, natural finish that holds up under bright lights and close-up shots.",
    includes: ["HD makeup application", "Hairstyling", "[PLACEHOLDER — add inclusions]"],
    price: "[PLACEHOLDER — add price]",
    duration: "[PLACEHOLDER]",
  },
  {
    slug: "bridal-hairstyling",
    name: "Bridal Hairstyling",
    short: "Elegant bridal hair, styled to complete your look.",
    description:
      "Bridal hairstyles from classic buns to soft waves, set to hold through the whole event and styled around your dupatta and jewellery.",
    includes: ["Bridal hairstyle", "Hair setting for dupatta", "[PLACEHOLDER — add inclusions]"],
    price: "[PLACEHOLDER — add price]",
    duration: "[PLACEHOLDER]",
  },
  {
    slug: "hair-skin-nails",
    name: "Hair, Skin, Nails & Aesthetics",
    short: "Everyday beauty services under one roof.",
    description:
      "Beyond makeup, Beauty Zone offers hair treatments and styling, facials and skin treatments, nail art and nail care, and aesthetic services — everything you need to look after yourself between occasions.",
    includes: ["Hair treatments & styling", "Facials & skin treatments", "Nail art & nail care", "Aesthetic treatments"],
    price: "[PLACEHOLDER — add price list]",
    duration: "[PLACEHOLDER]",
  },
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Use the booking form on this website — choose your service and date, and your request opens directly in our WhatsApp. You can also message us any time on 0341 9563645.",
  },
  {
    q: "How early should I book my bridal date?",
    a: "Bridal dates in wedding season fill quickly, so book as early as you can. Message us on WhatsApp with your wedding date and we will confirm availability.",
  },
  {
    q: "What are your package prices?",
    a: "[PLACEHOLDER — add package prices here, or write: Message us on WhatsApp and we will share the full bridal and party makeup price list.]",
  },
  {
    q: "Do you offer a complete mehndi, barat and walima package?",
    a: "Yes — mehndi, barat and walima looks can be booked together so your full wedding look is planned in one place. Ask us on WhatsApp for the combined package details.",
  },
  {
    q: "Where is the salon located?",
    a: "Purana College Road, Rubani Plaza, Mandian, Abbottabad. Tap the directions button on the contact page to open the location in Google Maps.",
  },
  {
    q: "What are your opening hours?",
    a: "[PLACEHOLDER — add opening hours here.]",
  },
  {
    q: "Is the New Year 50% off offer available now?",
    a: "Our New Year Special — 50% off on all services — is coming soon. Message us on WhatsApp to reserve your slot and we will confirm the offer dates.",
  },
  {
    q: "Can family members get party makeup on the same day?",
    a: "Yes, party makeup for family and guests can be booked alongside the bride. Tell us how many people in your WhatsApp message so we can plan the time.",
  },
];

export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? salon.whatsappDefaultMessage);
  return `https://wa.me/${salon.whatsappNumber}?text=${text}`;
}

export function serviceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
