import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/forms.css";
import { serif, sans, mono } from "./fonts";
import Footer from "@/components/Footer";
import Tracking from "@/components/Tracking";
import PhoneBar from "@/components/PhoneBar";
import JsonLd from "@/components/JsonLd";
import { site, previewMode } from "@/data/site";
import { organizationLd } from "@/lib/seo";
import tokens from "@/styles/tokens.json";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s` },
  description: "GREAM Business Solutions helps businesses around the world stop losing customers, get paid on time and see how they are really doing.",
  icons: { icon: "/favicon.svg" },
  // Private preview: keep every page out of search engines until PREVIEW_MODE=false.
  robots: previewMode ? { index: false, follow: false } : undefined,
};

// The browser theme colour comes from the tokens, like every other colour (meta tags can't read CSS variables).
export const viewport: Viewport = { themeColor: tokens.color.tokens.find((t) => t.name === "green")!.value };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={organizationLd} />
        <div className="page">
          <a className="skip" href="#main">Skip to content</a>
          <main id="main">{children}</main>
          <Footer />
          <PhoneBar />
        </div>
        <Analytics />
        <Tracking gaId={site.tracking.gaId} metaPixelId={site.tracking.metaPixelId} linkedinPartnerId={site.tracking.linkedinPartnerId} />
      </body>
    </html>
  );
}
