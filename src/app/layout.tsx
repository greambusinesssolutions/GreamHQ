import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/forms.css";
import { serif, sans, mono } from "./fonts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Tracking from "@/components/Tracking";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { site, previewMode } from "@/data/site";
import { organizationLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s` },
  description: "GREAM Business Solutions helps businesses around the world stop losing customers, get paid on time and see how they are really doing.",
  icons: { icon: "/favicon.svg" },
  // Private preview: keep every page out of search engines until PREVIEW_MODE=false.
  robots: previewMode ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#0d2b23" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={organizationLd} />
        <div className="page">
          <a className="skip" href="#main">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
          <Reveal />
        </div>
        <Analytics />
        <Tracking gaId={site.tracking.gaId} metaPixelId={site.tracking.metaPixelId} linkedinPartnerId={site.tracking.linkedinPartnerId} />
      </body>
    </html>
  );
}
