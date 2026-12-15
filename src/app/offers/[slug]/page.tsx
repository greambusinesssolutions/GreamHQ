import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import LedgerTable from "@/components/LedgerTable";
import FeedPanel from "@/components/FeedPanel";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import Steps from "@/components/Steps";
import Proof from "@/components/Proof";
import CTABand from "@/components/CTABand";
import { bySlug, getOffers } from "@/lib/content";
import { demo } from "@/content/demo";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "../offer.module.css";

// One template for every offer page. Each offer is a content file in content/offers
// (gream-site-handoff/preview/Offer.html, Offer-hours.html, Offer-customers.html, Offer-numbers.html).
// A new offer needs a new file, not a new page.
export const dynamicParams = false;
export const generateStaticParams = () => getOffers().map((o) => ({ slug: o.slug }));
type Params = { params: Promise<{ slug: string }> };

// Prices are written as {setup} and {monthly} in the content files and filled in from src/content/demo.ts.
const price = (t: string) => t.replaceAll("{setup}", demo.price.setup).replaceAll("{monthly}", demo.price.monthly);
const priced = <T extends { title: string; text: string }>(items: T[]) => items.map((x) => ({ ...x, text: price(x.text) }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const o = bySlug(getOffers(), slug, "offers").data;
  return pageMeta({ title: o.title, description: o.description, path: `/offers/${slug}` });
}

export default async function Offer({ params }: Params) {
  const { slug } = await params;
  const o = bySlug(getOffers(), slug, "offers").data;
  const { gap, changes, proof } = o;
  return (
    <>
      <Hero size="lg" title={o.headline} lede={o.lede} notes={o.notes.map((n) => ({ ...n, text: price(n.text) }))} cta={{ label: "Book a free business check", href: bookHref }} />

      <Section ground="mist" labelledBy="problems-h">
        <SectionHead id="problems-h" title={o.problems.heading} />
        <div className={s.grid}>
          {o.problems.items.map((x) => <Card key={x.title} rule compact title={x.title} text={x.text} />)}
        </div>
      </Section>

      <SplitSection
        ground="dark"
        labelledBy="gap-h"
        stick={false}
        left={{ basis: 380, children: <SplitHead id="gap-h" title={gap.heading} lede={gap.lede} /> }}
        right={{ grow: 1.2, basis: 520, children: gap.ledger
          ? <LedgerTable panel title={gap.ledger.title} columns={gap.ledger.columns} rows={gap.ledger.rows} total={gap.ledger.total} />
          : gap.feed ? <FeedPanel title={gap.feed.title} items={gap.feed.items} /> : null }}
      />

      {changes.lede ? (
        <SplitSection
          labelledBy="changes-h"
          left={{ basis: 380, children: <SplitHead id="changes-h" title={changes.heading} lede={changes.lede} /> }}
          right={{ grow: 1.2, basis: 520, children: <Rows items={changes.items} /> }}
        />
      ) : (
        <Section labelledBy="changes-h">
          <SectionHead id="changes-h" title={changes.heading} />
          <Rows items={changes.items} />
        </Section>
      )}

      {"quote" in proof ? (
        <Proof ground="sage" quote={demo.quotes[proof.quote]} />
      ) : (
        <SplitSection
          ground="sage"
          labelledBy="proof-h"
          left={{ basis: 400, children: <SplitHead id="proof-h" title={proof.heading} lede={proof.lede} /> }}
          right={{ grow: 1.1, basis: 480, children: <Card href="/work" rule compact label="Case study" title="Nobody leaves owing money" text="Every booking, charge and bill settled before the customer leaves." /> }}
        />
      )}

      <Section labelledBy="steps-h">
        <SectionHead id="steps-h" title={o.steps.heading} lede="You know what it is worth to your business before you pay anything." />
        <Steps items={priced(o.steps.items)} />
        {o.steps.cta && (
          <div className={s.cta}>
            <a className={s.button} href={bookHref} data-primary>Book a free business check</a>
            <p className={s.facts}><span>Free · 20 minutes</span><span>Setup from {demo.price.setup}</span><span>Your data stays yours</span></p>
          </div>
        )}
      </Section>

      <CTABand heading={o.cta} />
    </>
  );
}
