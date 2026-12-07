import Link from "next/link";
import { CookieSettingsButton } from "./Tracking";
import { site } from "@/data/site";
import Logo from "./Logo";
import s from "./Footer.module.css";

export default function Footer() {
  const tracking = site.tracking.gaId || site.tracking.metaPixelId || site.tracking.linkedinPartnerId;
  return (
    <footer className={s.foot}>
      <div className={`wrap ${s.in}`}>
        <div>
          <Logo variant="reverse" className={s.logo} />
          <p>Building the infrastructure for more intelligent businesses.</p>
        </div>
        <div className={s.links}>
          <Link href="/company">Company</Link>
          <Link href="/partners">Partners</Link>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {/* Not in the design: the privacy policy and cookie choice must stay reachable from every page. */}
          <Link href="/privacy">Privacy</Link>
          {tracking && <CookieSettingsButton />}
          <span>© {new Date().getFullYear()} GREAM</span>
        </div>
      </div>
    </footer>
  );
}
