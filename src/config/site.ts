/**
 * JM Travels — central site configuration.
 *
 * This is the single source of truth for business identity, contact details and
 * social links. Everything marked "REPLACE" below is a placeholder — the site will
 * run and look correct with these values, but they are not real and must be updated
 * before launch. Nothing else in the codebase should hardcode these values; import
 * from here instead so a future update only has to happen in one place.
 */

export const site = {
  name: "JM Travels",
  legalName: "JM Travels", // REPLACE: registered business name if different
  tagline: "Travel better. We'll plan the details.",
  description:
    "JM Travels takes care of the planning, coordination and details behind your journey: from curated trips you can simply join to bespoke experiences designed around you.",

  founder: {
    name: "Jemima",
    title: "Lead Traveller, JM Travels",
    photo: "/images/founder/founder-portrait.jpg",
  },

  contact: {
    whatsappNumber: "2348143720768",
    whatsappDisplay: "+234 814 372 0768",
    phoneDisplay: "+234 814 372 0768",
    email: "hello@jmtravels.com", // REPLACE
    location: "Lagos, Nigeria", // REPLACE if different / add serviced markets
    latitude: 6.5244, // REPLACE with a real office location if there is one
    longitude: 3.3792, // Currently centred on Lagos generally, not a specific address
  },

  // Shown near forms and on the thank-you page. Keep this realistic and update it
  // if actual response times change as the business grows.
  responseTimePromise: "1 business day",

  social: {
    instagram: "https://instagram.com/jmtravels", // REPLACE
    tiktok: "https://tiktok.com/@jmtravels", // REPLACE
    instagramHandle: "@jmtravels",
    tiktokHandle: "@jmtravels",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Trips", href: "/trips" },
    { label: "Destinations", href: "/destinations" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],

  primaryCta: { label: "Plan My Trip", href: "/bespoke-travel" },
  // For everything that isn't a full trip: visas, consultations, flights, hotels, transfers.
  servicesCta: { label: "Other Services", href: "/service-enquiry" },

  // Pages that aren't in the main nav or on the (deliberately short) homepage,
  // surfaced in the footer so they stay discoverable.
  moreLinks: [
    { label: "Bespoke Travel", href: "/bespoke-travel" },
    { label: "Service Enquiry", href: "/service-enquiry" },
    { label: "Visa Assistance", href: "/visa-assistance" },
    { label: "Consultations", href: "/consultations" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "FAQs", href: "/faqs" },
    { label: "Refer Someone", href: "/refer" },
  ],

  footerLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],

  /**
   * Third-party service keys. The Web3Forms access key is public by design (it
   * ships in the browser bundle either way), so it lives here and needs no
   * hosting setup; a PUBLIC_WEB3FORMS_KEY environment variable overrides it.
   * GA is optional and read from the environment only.
   */
  integrations: {
    web3formsKey: (import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined) || "c207a023-ab1a-4f4e-a725-6c7b70e09b3c",
    gaMeasurementId: import.meta.env.PUBLIC_GA_MEASUREMENT_ID as string | undefined,
  },
};

/** Builds a wa.me deep link with an optional pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const whatsappMessages = {
  general: "Hi JM Travels, I'm interested in planning a trip and would like some assistance.",
  bespoke: "Hi JM Travels, I'd like to build a bespoke trip. Here's what I'm thinking:",
  visa: "Hi JM Travels, I'd like to enquire about visa assistance.",
  services: "Hi JM Travels, I'd like to enquire about one of your services.",
  consultation: "Hi JM Travels, I'd like to book a travel consultation.",
  trip: (tripName: string) => `Hi JM Travels, I'm interested in the "${tripName}" trip.`,
};
