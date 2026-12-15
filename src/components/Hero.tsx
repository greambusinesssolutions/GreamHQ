import Link from "next/link";
import type { ReactNode } from "react";
import Header from "./Header";
import s from "./Hero.module.css";

type Note = { label: string; text: ReactNode; sub?: string };

type Props = {
  /** Word-by-word headline: each line rises in on load, one after another (Home). */
  lines?: string[];
  /** Statement headline: one sentence that rises in as a block with its notes (inside pages). */
  title?: string;
  lede?: ReactNode;
  /** A second, smaller line under the lede (Home). */
  sub?: ReactNode;
  notes?: Note[];
  cta?: { label: string; href: string };
  ctaNote?: string;
  /** Statement headline size: "md" clamp(40px, 7vw, 100px), "lg" clamp(46px, 8vw, 116px). */
  size?: "md" | "lg";
  id?: string;
};

/** The editorial hero every page opens with: ruled ledger lines, a 2px top rule, a huge serif headline,
    margin notes and, where the page has one, its primary button. The site header sits on the same ruled ground. */
export default function Hero({ lines, title, lede, sub, notes = [], cta, ctaNote, size = "md", id = "hero-title" }: Props) {
  const statement = !lines;
  return (
    <section className={s.ruled} aria-labelledby={id}>
      <Header />
      <div className="wrap">
        <div className={s.hero}>
          <div className={`${s.main} ${statement ? s.rise : ""}`}>
            {lines ? (
              <h1 className={s.h1} id={id}>
                {lines.map((l, i) => (
                  <span key={l} className={s.word} style={{ animationDelay: `${i * 0.12}s` }}>{l}</span>
                ))}
              </h1>
            ) : (
              <h1 className={`${s.statement} ${size === "lg" ? s.statementLg : ""}`} id={id}>{title}</h1>
            )}
            {lede && (
              <p className={`${s.lede} ${statement ? s.ledeWide : s.word}`} style={statement ? undefined : { animationDelay: `${(lines?.length ?? 0) * 0.12}s` }}>{lede}</p>
            )}
            {sub && <p className={`${s.sub} ${s.word}`} style={{ animationDelay: `${(lines?.length ?? 0) * 0.12 + 0.06}s` }}>{sub}</p>}
          </div>
          {(notes.length > 0 || cta) && (
            <div className={`${s.side} ${s.rise} ${statement ? s.sideStatement : ""}`} style={{ animationDelay: statement ? "0.12s" : "0.18s" }}>
              {notes.map((n) => (
                <div key={n.label} className={s.note}>
                  <p className={s.noteLabel}>{n.label}</p>
                  <p className={s.noteText}>{n.text}</p>
                  {n.sub && <p className={s.noteSub}>{n.sub}</p>}
                </div>
              ))}
              {cta && <Link className={s.cta} href={cta.href} data-primary>{cta.label}</Link>}
              {ctaNote && <p className={s.ctaNote}>{ctaNote}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** The ruled ground and header on their own, for pages whose opening has its own layout (the business check). */
export function HeroFrame({ labelledBy, children }: { labelledBy: string; children: ReactNode }) {
  return (
    <section className={s.ruled} aria-labelledby={labelledBy}>
      <Header />
      <div className="wrap">{children}</div>
    </section>
  );
}
