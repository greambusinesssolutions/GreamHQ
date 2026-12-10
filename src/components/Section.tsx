import type { CSSProperties, ReactNode } from "react";
import s from "./Section.module.css";

export type Ground = "paper" | "mist" | "sage" | "field" | "dark";

type Props = {
  ground?: Ground;
  id?: string;
  labelledBy?: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** A page section: a ground, 136px of vertical room (88px on phones), and the content column. */
export default function Section({ ground = "paper", id, labelledBy, label, className = "", style, children }: Props) {
  return (
    <section className={`${s.section} ${s[ground]}`} id={id} aria-labelledby={labelledBy} aria-label={label}>
      <div className={`wrap ${s.in} ${className}`} style={style}>{children}</div>
    </section>
  );
}

type Side = { grow?: number; basis: number; children: ReactNode; className?: string };

/** Two columns that sit side by side and wrap to one column when there isn't room (flex-basis decides, as in the design). */
/** Columns start at the same top line; on desktop the left (heading) column is sticky. */
export function SplitSection({ ground, id, labelledBy, gap = "72px", left, right, stick = true }: { ground?: Ground; id?: string; labelledBy?: string; gap?: "48px" | "64px" | "72px"; left: Side; right: Side; stick?: boolean }) {
  const col = (x: Side): CSSProperties => ({ flex: `${x.grow ?? 1} 1 ${x.basis}px`, minWidth: 0 });
  return (
    <Section ground={ground} id={id} labelledBy={labelledBy} className={s.split} style={{ ["--split-gap" as string]: gap === "48px" ? "var(--space-12)" : gap === "64px" ? "64px" : "var(--space-18)" }}>
      <div className={`${stick ? s.stick : ""} ${left.className ?? ""}`} style={col(left)}>{left.children}</div>
      <div className={right.className} style={col(right)}>{right.children}</div>
    </Section>
  );
}

/** Section heading at the size the design gives it: clamp(44px, 5vw, 64px), or 60px at most where marked. */
export function SectionTitle({ id, children, max = 64, className = "" }: { id?: string; children: ReactNode; max?: 60 | 64; className?: string }) {
  return <h2 id={id} className={`${s.title} ${max === 60 ? s.title60 : ""} ${className}`}>{children}</h2>;
}

/** A section's opening: heading (60px at most, 880px wide) and an intro line under it. */
export function SectionHead({ id, title, sub, lede }: { id?: string; title: string; sub?: string; lede?: string }) {
  return (
    <div className={`${s.head} ${lede ? "" : s.headBare}`}>
      <SectionTitle id={id} max={60} className={`${s.headTitle} ${sub ? s.withSub : ""}`}>{title}</SectionTitle>
      {sub && <p className={s.sub}>{sub}</p>}
      {lede && <p className={s.headLede}>{lede}</p>}
    </div>
  );
}

/** A split column's opening: heading with 24px under it, then a 19px intro. */
export function SplitHead({ id, title, sub, lede, max = 60 }: { id?: string; title: string; sub?: string; lede?: string; max?: 60 | 64 }) {
  return (
    <>
      <SectionTitle id={id} max={max} className={`${s.splitTitle} ${sub ? s.withSub : ""}`}>{title}</SectionTitle>
      {sub && <p className={s.sub}>{sub}</p>}
      {lede && <p className={s.splitLede}>{lede}</p>}
    </>
  );
}
