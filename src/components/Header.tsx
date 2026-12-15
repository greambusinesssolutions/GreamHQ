import Link from "next/link";
import { nav, bookHref } from "@/data/nav";
import Logo from "./Logo";
import s from "./Header.module.css";

// The site header. It sits inside each page's Hero, on the ruled ledger background.
// Under 760px the links collapse into a "Menu" dropdown (a native <details>, so it works without JavaScript),
// and the booking button moves to the phone bar at the bottom of the screen.
export default function Header() {
  return (
    <header className={`wrap ${s.header}`}>
      <Link className={s.brand} href="/" aria-label="GREAM, home">
        <Logo className={s.logo} />
      </Link>
      <nav className={s.links} aria-label="Main">
        {nav.map((l) => (
          <Link key={l.href} className={s.link} href={l.href}>{l.label}</Link>
        ))}
        <details className={s.menu}>
          <summary className={s.menuButton}><span className={s.whenClosed}>Menu</span><span className={s.whenOpen}>Close</span></summary>
          <div className={s.menuPanel}>
            {nav.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </div>
        </details>
        <Link className={s.cta} href={bookHref}>Book a free business check</Link>
      </nav>
    </header>
  );
}
