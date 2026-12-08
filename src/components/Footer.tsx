import Link from "next/link";
import { CookieSettingsButton } from "./Tracking";
import { site } from "@/data/site";
import { bookHref } from "@/data/nav";
import Logo from "./Logo";
import s from "./Footer.module.css";

// The site map: GREAM and the booking link, the four results, the company pages, and contact with the legal pages.
const results = [
  { href: "/offers/get-paid", label: "More revenue, collected" },
  { href: "/offers/hours-back", label: "Hours back" },
  { href: "/offers/customers-answered", label: "Every customer answered" },
  { href: "/offers/your-numbers", label: "Your numbers, clearly" },
];
const company = [
  { href: "/what-we-do", label: "What we do" },
  { href: "/products", label: "Products" },
  { href: "/work", label: "Work" },
  { href: "/company", label: "About" },
  { href: "/partners", label: "Partners" },
  { href: "/insights", label: "Insights" },
];

export default function Footer() {
  const tracking = site.tracking.gaId || site.tracking.metaPixelId || site.tracking.linkedinPartnerId;
  return (
    <footer className={s.foot}>
      <div className={`wrap ${s.cols}`}>
        <div className={s.brand}>
          <Logo variant="reverse" className={s.logo} />
          <p>Building the infrastructure for more intelligent businesses.</p>
          <Link href={bookHref}>Book a free business check</Link>
        </div>
        <nav className={s.col} aria-label="Results">
          <p className={s.h}>Results</p>
          {results.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav className={`${s.col} ${s.company}`} aria-label="Company">
          <p className={s.h}>Company</p>
          {company.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className={`${s.col} ${s.contact}`}>
          <p className={s.h}>Contact</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          {tracking && <CookieSettingsButton />}
        </div>
      </div>
      <div className={`wrap ${s.base}`}>© 2026 GREAM</div>
    </footer>
  );
}
