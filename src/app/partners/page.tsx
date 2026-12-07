import Hero from "@/components/Hero";
import Section, { DarkGridSection, SplitSection, SectionHead, SplitHead } from "@/components/Section";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import CTABand from "@/components/CTABand";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import s from "./partners.module.css";

export const metadata = pageMeta({
  title: "Partners · GREAM",
  description: "We work with partners who serve the same businesses we do. You keep your clients and your name. We bring the systems that make the work faster and better.",
  path: "/partners",
});

const ways = [
  { label: "Service partners", title: "Accounting and bookkeeping firms", text: "Faster, cleaner books and money collected on time for your clients, with GREAM behind your service." },
  { label: "Delivery partners", title: "Agencies and consultancies", text: "Offer systems and AI work under your own brand. We deliver, you keep the relationship." },
  { label: "Build with us", title: "Product partners", text: "Have an idea or an audience? Build a product with us and share in what it earns." },
  { label: "Referrals", title: "Referral partners", text: "Introduce businesses that need us. Earn a share of every project that comes from it." },
];

/** Partner types and benefits (gream-site-handoff/preview/Partners.html). */
export default function Partners() {
  return (
    <>
      <Hero
        size="lg"
        title="Grow together."
        lede="We work with partners who serve the same businesses we do. You keep your clients and your name. We bring the systems that make the work faster and better."
        notes={[
          { label: "You keep", text: "Your clients, your brand, your relationships." },
          { label: "We bring", text: "The systems, the build and the upkeep." },
        ]}
      />

      <Section ground="sage" labelledBy="ways-h">
        <SectionHead id="ways-h" title="Ways to partner" />
        <div className={s.grid}>
          {ways.map((w) => <Card key={w.title} rule compact label={w.label} title={w.title} text={w.text} />)}
        </div>
      </Section>

      <DarkGridSection labelledBy="get-h" className={s.get}>
        <div className={s.getText}>
          <SplitHead id="get-h" title="What partners get" lede="Clear terms, a team that answers quickly, and work you are proud to put your name to." />
        </div>
        <div className={s.getRows}>
          <Rows
            dark
            items={[
              { title: "Your clients stay yours", text: "We never go around you." },
              { title: "More to offer", text: "New services without hiring or building them yourself." },
              { title: "A shared upside", text: "Clear terms on revenue for every client or product." },
              { title: "A team behind you", text: "Builders who keep things working." },
            ]}
          />
        </div>
      </DarkGridSection>

      <SplitSection
        labelledBy="talk-h"
        left={{ basis: 400, children: <SplitHead id="talk-h" title="Let's talk" lede="Tell us about your business and who you serve." /> }}
        right={{ grow: 1.1, basis: 480, children: <a className={s.mail} href={`mailto:${site.email}`}>{site.email}</a> }}
      />

      <CTABand heading="Build what comes next with us." />
    </>
  );
}
