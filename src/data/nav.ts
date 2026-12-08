// Menu and booking links: shared by server and client components.
export const nav = [
  { href: "/what-we-do", label: "What we do" },
  { href: "/products", label: "Products" },
  { href: "/work", label: "Work" },
  { href: "/company", label: "Company" },
  { href: "/partners", label: "Partners" },
  { href: "/insights", label: "Insights" },
];

// Every "Book a free business check" button opens the four-step business check.
export const bookHref = "/business-check";

// The booking page the business check embeds at step 4 (BOOKING_URL, set in next.config.ts).
export const calHref = process.env.BOOKING_URL as string;
