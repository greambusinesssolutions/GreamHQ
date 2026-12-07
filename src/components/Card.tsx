import Link from "next/link";
import type { ReactNode } from "react";
import s from "./Card.module.css";

type Props = {
  href?: string;
  title: string;
  text?: ReactNode;
  label?: string;
  more?: string;
  /** The 2px Ledger Green top rule. */
  rule?: boolean;
  tone?: "paper" | "field";
  size?: "title" | "large";
  /** Service and case cards use a 32px title and a 10px gap; offer cards 34px and 12px. */
  compact?: boolean;
  className?: string;
};

/** A card: hairline border, serif title, short text. Clickable cards darken their border on hover. */
export default function Card({ href, title, text, label, more, rule = false, tone = "paper", size = "title", compact = false, className = "" }: Props) {
  const cls = `${s.card} ${compact ? s.compact : ""} ${rule ? s.rule : ""} ${tone === "field" ? s.field : ""} ${size === "large" ? s.large : ""} ${className}`;
  const inner = (
    <>
      {label && <p className={s.label}>{label}</p>}
      <h3 className={s.title}>{title}</h3>
      {text && <p className={s.text}>{text}</p>}
      {more && <span className={s.more}>{more}</span>}
    </>
  );
  return href ? <Link className={`${cls} ${s.link}`} href={href}>{inner}</Link> : <div className={cls}>{inner}</div>;
}
