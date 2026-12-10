import Card from "./Card";
import { demo, type Quote } from "@/content/demo";
import s from "./Proof.module.css";

type Ground = "paper" | "mist" | "sage";

/** Proof: an example client quote beside the case study, both columns under a 2px rule at the same height.
    The quote and the countries line come from src/content/demo.ts and stay labelled until they are real. */
export default function Proof({ heading = "Already working for businesses.", sub, ground = "mist", quote = demo.quotes.hospitality, id = "proof-h" }: { heading?: string; sub?: string; ground?: Ground; quote?: Quote; id?: string }) {
  return (
    <section className={`${s.proof} ${s[ground]}`} aria-labelledby={id}>
      <div className={`wrap ${s.in}`}>
        <figure className={s.quote}>
          <p className={s.label}>{demo.quoteLabel}</p>
          <blockquote className={s.text}>“{quote.text}”</blockquote>
          <figcaption className={s.by}>{quote.attribution}</figcaption>
        </figure>
        <div className={s.side}>
          <div>
            <h2 className={s.h} id={id}>{heading}</h2>
            {sub && <p className={s.sub}>{sub}</p>}
          </div>
          <Card href="/work" rule label="Case study" title="Nobody leaves owing money" text="Every booking, charge and bill settled before the customer leaves." more="Read the story" className={s.card} />
          <p className={s.where}>Working with businesses in {demo.countries}</p>
        </div>
      </div>
    </section>
  );
}
