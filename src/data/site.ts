/* Site settings. Endpoints and the booking page come from environment variables
   (set them in Vercel → Settings → Environment Variables); the values after ?? are
   the fallbacks used when a variable is not set. An empty endpoint makes that form
   open the visitor's email app addressed to `email`. */
const env = process.env;

export const site = {
  name: "GREAM",
  url: "https://www.greamhq.com",
  email: "hello@greamhq.com",
  tagline: "Your Business. Greater Possibilities.",
  descriptor: "Products · Solutions · Services",
  endpoints: {
    // The free business check (Formspree): the answers reach hello@greamhq.com before the call.
    check: env.FORM_ENDPOINT_CHECK ?? "https://formspree.io/f/maeovrbp",
    newsletter: env.NEWSLETTER_ENDPOINT ?? "",
    partner: env.FORM_ENDPOINT_PARTNER ?? "",
  },
  // WhatsApp: digits with country code; the number is never shown on the page.
  whatsapp: "2349019291681",
  whatsappMessage: "Hi, I'd like to find out more about a free business check.",
  // Company LinkedIn page; the footer shows a LinkedIn link once this is set.
  linkedin: "",
  // Tracking: Google Analytics, and advertising tags for retargeting. Each loads only when its ID
  // is set and the visitor says yes to cookies.
  tracking: {
    gaId: /^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID ?? "") ? env.GA_MEASUREMENT_ID! : "",
    metaPixelId: (env.META_PIXEL_ID ?? "").replace(/\D/g, ""),
    linkedinPartnerId: (env.LINKEDIN_PARTNER_ID ?? "").replace(/\D/g, ""),
  },
};

/** Private preview: noindex on every page, robots.txt blocks everything, no sitemap.
    The site is public: set PREVIEW_MODE=true (Vercel → Environment Variables) to hide it again. */
export const previewMode = env.PREVIEW_MODE === "true";


export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
export { nav, bookHref } from "./nav";
