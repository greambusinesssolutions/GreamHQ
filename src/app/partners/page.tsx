import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import Steps from "@/components/Steps";
import CTABand from "@/components/CTABand";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import s from "./partners.module.css";

export const metadata = pageMeta({
  title: "Partners · GREAM",
  description: "We work with partners who serve the same businesses we do. You keep your clients and your name. We do the delivery.",
  path: "/partners",
});

const ways = [
  { label: "Service partners", title: "Accounting and bookkeeping firms", text: "Cleaner books and money collected on time for your clients, with GREAM doing the work behind your service." },
  { label: "Delivery partners", title: "Agencies and consultancies", text: "Offer more services to your clients under your own brand. We deliver, you keep the relationship." },
  { label: "Build with us", title: "Product partners", text: "Have an idea or an audience? Build a product with us and share in what it earns." },
  { label: "Referrals", title: "Referral partners", text: "Introduce businesses that need us. Earn a share of every project that comes from it." },
];

/** Partner types, what partners get and how to start (gream-site-handoff/preview/Partners.html). */
export default function Partners() {
  return (
    <>
      <Hero
        size="lg"
        title="Partner with GREAM."
        lede="We work with partners who serve the same businesses we do. You keep your clients and your name. We do the delivery."
        notes={[
          { label: "You keep", text: "Your clients, your brand, your relationships." },
          { label: "We bring", text: "The delivery and the upkeep." },
        ]}
      />

      <Section ground="sage" labelledBy="ways-h">
        <SectionHead id="ways-h" title="Ways to partner" />
        <div className={s.grid}>
          {ways.map((w) => <Card key={w.title} rule label={w.label} title={w.title} text={w.text} className={s.card} />)}
        </div>
      </Section>

      <SplitSection
        ground="dark"
        labelledBy="get-h"
        left={{ basis: 380, children: <SplitHead id="get-h" title="What partners get" lede="Clear terms, quick answers and work you can put your name to." /> }}
        right={{ grow: 1.2, basis: 520, children: (
          <Rows
            dark
            items={[
              { title: "Your clients stay yours", text: "We never go around you." },
              { title: "More to offer", text: "New services without hiring or building them yourself." },
              { title: "A shared upside", text: "Clear terms on revenue for every client or product." },
              { title: "A team behind you", text: "Engineers who build the work and keep it running." },
            ]}
          />
        ) }}
      />

      <Section labelledBy="become-h">
        <SectionHead id="become-h" title="Becoming a partner" lede="Three steps, usually within two weeks." />
        <Steps
          items={[
            { title: "Intro call", text: "We learn who you serve and what they need." },
            { title: "Agree terms", text: "Clear terms on clients, revenue and who does what." },
            { title: "First client together", text: "We deliver, you keep the relationship." },
          ]}
        />
        <div className={s.after}>
          <a className={s.talk} href={`mailto:${site.email}?subject=${encodeURIComponent("Partnering with GREAM")}`}>Talk to us about partnering</a>
        </div>
      </Section>

      <CTABand heading="Want to work together?" />
    </>
  );
}
