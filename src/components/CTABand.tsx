import Link from "next/link";
import { bookHref } from "@/data/nav";
import s from "./CTABand.module.css";

/** The closing Vermilion band: one question and the booking button. Text on Vermilion is always white. */
export default function CTABand({ heading, button = "Book a free business check", href = bookHref, id = "cta" }: { heading: string; button?: string; href?: string; id?: string }) {
  return (
    <section className={s.band} aria-labelledby={`${id}-h`} data-primary>
      <div className={`wrap ${s.in}`}>
        <h2 className={s.h} id={`${id}-h`}>{heading}</h2>
        <Link className={s.button} href={href}>{button}</Link>
      </div>
    </section>
  );
}
