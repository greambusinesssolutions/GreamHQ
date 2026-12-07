// Menu and booking link: shared by server and client components.
export const nav = [
  { href: "/#what-we-do", label: "What we do", match: "/what-we-do" },
  { href: "/products", label: "Products", match: "/products" },
  { href: "/work", label: "Work", match: "/work" },
  { href: "/about", label: "Company", match: "/about" },
  { href: "/partners", label: "Partners", match: "/partners" },
  { href: "/insights", label: "Insights", match: "/insights" },
];

// Every "Book" button goes straight to the booking page (BOOKING_URL, set in next.config.ts).
export const bookHref = process.env.BOOKING_URL as string;
