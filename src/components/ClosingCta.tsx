import Link from "next/link";
import { site } from "@/data/site";
import { bookHref } from "@/data/nav";
import s from "./ClosingCta.module.css";

type Props = { heading: string; text?: string; button?: string; href?: string; id?: string };

/** Closing call to action on sage with the ledger grid, so it never runs into the green footer. Holds the screen's one Vermilion button. */
export default function ClosingCta({ heading, text, button = "Book a free business check", href = bookHref, id = "next-step" }: Props) {
  return (
    <section className="section ground-sage ledger-grid" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 className={`t-display ${s.h}`} id={`${id}-h`}>{heading.replace(/\.$/, "")}</h2>
        {text && <p className={`t-lede ${s.txt}`}>{text}</p>}
        <div className={`actions ${s.row}`}>
          <Link className="btn btn-primary" href={href}>
            {button}
          </Link>
          <a className={s.mail} href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </section>
  );
}
