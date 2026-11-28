import Link from "next/link";
import { site } from "@/data/site";
import { bookHref } from "@/data/nav";
import s from "./DarkCta.module.css";

type Props = { heading: string; text?: string; button?: string; href?: string; id?: string };

/** Dark closing call to action on the ledger grid. Holds the screen's one Vermilion button. */
export default function DarkCta({ heading, text, button = "Book a free business check", href = bookHref, id = "next-step" }: Props) {
  return (
    <section className="section dark ledger-grid" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 className={`t-display ${s.h}`} id={`${id}-h`}>{heading}</h2>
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
