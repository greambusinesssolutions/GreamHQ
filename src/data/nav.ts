// Menu and booking links: shared by server and client components.
export const nav = [
  { href: "/what-we-do", label: "What we do" },
  { href: "/products", label: "Products" },
  { href: "/work", label: "Work" },
  { href: "/company", label: "Company" },
  { href: "/insights", label: "Insights" },
];

// The GREAM booking page on cal.com (BOOKING_URL, set in next.config.ts).
export const calHref = process.env.BOOKING_URL as string;

// Every "Book a free business check" button goes straight to the booking page.
export const bookHref = calHref;
