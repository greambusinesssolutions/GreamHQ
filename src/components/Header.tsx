import Link from "next/link";
import { nav } from "@/data/nav";
import s from "./Header.module.css";

// The site header. It sits inside each page's Hero, on the ruled ledger background.
// Under 760px the links collapse into a "Menu" dropdown (a native <details>, so it works without JavaScript).
export default function Header() {
  return (
    <header className={`wrap ${s.header}`}>
      {/* TODO(logo): replace this stand-in with the official GREAM logo SVG files (Primary and Reverse) from Tobi. */}
      <Link className={s.brand} href="/" aria-label="GREAM, home">
        <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
          <rect x="2" y="4" width="10" height="4" fill="var(--green)" />
          <rect x="2" y="11" width="16" height="4" fill="var(--green)" />
          <rect x="2" y="18" width="22" height="4" fill="var(--action)" />
        </svg>
        <span className={s.word}>GREAM</span>
      </Link>
      <nav className={s.links} aria-label="Main">
        {nav.map((l) => (
          <Link key={l.href} className={s.link} href={l.href}>{l.label}</Link>
        ))}
        <details className={s.menu}>
          <summary className={s.menuButton}>Menu</summary>
          <div className={s.menuPanel}>
            {nav.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </div>
        </details>
        <Link className={s.cta} href="/business-check">Book a free business check</Link>
      </nav>
    </header>
  );
}
