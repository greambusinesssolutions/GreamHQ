import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section, { DarkGridSection, SplitSection, SectionHead, SplitHead } from "@/components/Section";
import LedgerTable from "@/components/LedgerTable";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import Steps from "@/components/Steps";
import CTABand from "@/components/CTABand";
import { bySlug, getOffers } from "@/lib/content";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "../offer.module.css";

// One template for every offer landing page. Each offer is a content file in content/offers
// (gream-site-handoff/preview/Offer.html); a new offer needs a new file, not a new page.
export const dynamicParams = false;
export const generateStaticParams = () => getOffers().map((o) => ({ slug: o.slug }));
type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const o = bySlug(getOffers(), slug, "offers").data;
  return pageMeta({ title: o.title, description: o.description, path: `/offers/${slug}` });
}

export default async function Offer({ params }: Params) {
  const { slug } = await params;
  const o = bySlug(getOffers(), slug, "offers").data;
  return (
    <>
      <Hero size="lg" title={o.headline} lede={o.lede} notes={o.notes} cta={{ label: "Book a free business check", href: bookHref }} />

      <Section ground="mist" labelledBy="problems-h">
        <SectionHead id="problems-h" title={o.problems.heading} />
        <div className={s.grid}>
          {o.problems.items.map((x) => <Card key={x.title} rule compact title={x.title} text={x.text} />)}
        </div>
      </Section>

      <DarkGridSection labelledBy="gap-h" className={s.gap}>
        <div className={s.gapText}>
          <SplitHead id="gap-h" title={o.gap.heading} lede={o.gap.lede} />
        </div>
        <div className={s.gapPanel}>
          <LedgerTable panel title={o.gap.ledger.title} columns={o.gap.ledger.columns} rows={o.gap.ledger.rows} total={o.gap.ledger.total}>
            <p className={s.note}>An illustrative example, not a client result. What you recover depends on your business.</p>
          </LedgerTable>
        </div>
      </DarkGridSection>

      <Section labelledBy="rows-h">
        <SectionHead id="rows-h" title={o.rows.heading} />
        <Rows items={o.rows.items} />
      </Section>

      <SplitSection
        ground="sage"
        labelledBy="proof-h"
        left={{ basis: 400, children: <SplitHead id="proof-h" title={o.proof.heading} lede={o.proof.lede} /> }}
        right={{ grow: 1.1, basis: 480, children: <Card href={o.proof.card.href} rule compact label={o.proof.card.label} title={o.proof.card.title} text={o.proof.card.text} more="Read the case study" /> }}
      />

      <Section labelledBy="steps-h">
        <SectionHead id="steps-h" title={o.steps.heading} />
        <Steps items={o.steps.items} />
      </Section>

      <CTABand heading={o.cta} />
    </>
  );
}
