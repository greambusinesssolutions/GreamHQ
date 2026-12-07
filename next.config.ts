import type { NextConfig } from "next";

// Static export: every page is plain HTML, served by Vercel.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  // The booking page every "Book" button opens. Inlined at build time so pages and browser code agree.
  env: { BOOKING_URL: process.env.BOOKING_URL || "https://cal.com/greamhq/business-check" },
};

export default nextConfig;
