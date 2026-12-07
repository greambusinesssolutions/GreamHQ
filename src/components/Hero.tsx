import Link from "next/link";
import type { ReactNode } from "react";
import Header from "./Header";
import s from "./Hero.module.css";

type Note = { label: string; text: string };

type Props = {
  /** Headline lines; each rises in on load, one after another. */
  lines: string[];
  lede?: ReactNode;
  notes?: Note[];
  cta?: { label: string; href: string };
  ctaNote?: string;
  id?: string;
};

/** The editorial hero every page opens with: ruled ledger lines, a 2px top rule, a huge serif headline,
    margin notes and the page's one primary button. The site header sits on the same ruled ground. */
export default function Hero({ lines, lede, notes = [], cta, ctaNote, id = "hero-title" }: Props) {
  return (
    <section className={s.ruled} aria-labelledby={id}>
      <Header />
      <div className="wrap">
        <div className={s.hero}>
          <div className={s.main}>
            <h1 className={s.h1} id={id}>
              {lines.map((l, i) => (
                <span key={l} className={s.word} style={{ animationDelay: `${i * 0.2}s` }}>{l}</span>
              ))}
            </h1>
            {lede && <p className={`${s.word} ${s.lede}`} style={{ animationDelay: `${lines.length * 0.2}s` }}>{lede}</p>}
          </div>
          {(notes.length > 0 || cta) && (
            <div className={s.side}>
              {notes.map((n) => (
                <div key={n.label} className={s.note}>
                  <p className={s.noteLabel}>{n.label}</p>
                  <p className={s.noteText}>{n.text}</p>
                </div>
              ))}
              {cta && <Link className={s.cta} href={cta.href}>{cta.label}</Link>}
              {ctaNote && <p className={s.ctaNote}>{ctaNote}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
