// Menu and booking links: shared by server and client components.
// Insights stays out of the menu until real articles exist.
export const nav = [
  { href: "/what-we-do", label: "What we do" },
  { href: "/products", label: "Products" },
  { href: "/work", label: "Work" },
  { href: "/company", label: "Company" },
];

// Every "Book a free business check" button opens the four-step business check.
export const bookHref = "/business-check";

// The booking page the business check embeds at step 4 (BOOKING_URL, set in next.config.ts).
export const calHref = process.env.BOOKING_URL as string;
