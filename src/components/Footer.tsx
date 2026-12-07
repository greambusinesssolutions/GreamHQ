import Link from "next/link";
import { CookieSettingsButton } from "./Tracking";
import { site } from "@/data/site";
import s from "./Footer.module.css";

// Services without a page of their own link to the What we do section on the home page.
const whatWeDo = [
  { href: "/what-we-do/business-systems", label: "Business systems and software" },
  { href: "/what-we-do/ai-agents", label: "AI and intelligent automation" },
  { href: "/#what-we-do", label: "Systems integration" },
  { href: "/what-we-do/custom-software", label: "Digital platforms" },
  { href: "/#what-we-do", label: "Technology consulting" },
];

const company = [
  { href: "/about", label: "About GREAM" },
  { href: "/#approach", label: "Our approach" },
  { href: "/work", label: "Our work" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  const connect = [
    ...(site.linkedin ? [{ href: site.linkedin, label: "LinkedIn" }] : []),
    { href: `mailto:${site.email}`, label: "Email" },
  ];
  const lists = [
    { label: "Company", links: company },
    { label: "What we do", links: whatWeDo },
    { label: "Connect", links: connect },
  ];
  return (
    <footer className={`dark ${s.foot}`}>
      <div className="wrap">
        <div className={s.grid}>
          <div>
            <p className={`t-title ${s.tag}`}>The next generation of business operations.</p>
            <p className="t-small">Building the infrastructure for more intelligent businesses.</p>
          </div>
          {lists.map((l) => (
            <nav aria-label={l.label} key={l.label}>
              <p className={`t-label ${s.h}`}>{l.label}</p>
              <ul className={s.list}>
                {l.links.map((x) => (
                  <li key={x.label}><Link href={x.href}>{x.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={`t-caption ${s.base}`}>
          <span>© {new Date().getFullYear()} GREAM. All rights reserved.</span>
          <span className={s.legal}>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
            {(site.tracking.gaId || site.tracking.metaPixelId || site.tracking.linkedinPartnerId) && <CookieSettingsButton />}
          </span>
        </div>
      </div>
    </footer>
  );
}
