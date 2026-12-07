import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import FactStrip from "@/components/FactStrip";
import IndexRows from "@/components/IndexRows";
import CaseCard from "@/components/CaseCard";
import HeroScene, { type SceneCopy } from "@/components/motion/HeroScene";
import RiskCalculator from "@/components/motion/RiskCalculator";
import StepsScroll from "@/components/motion/StepsScroll";
import { steps } from "@/data/steps";
import Faq from "@/components/Faq";
import { getExample, getFaqs, getServices, getWork } from "@/lib/content";
import { site } from "@/data/site";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./offer.module.css";

export const metadata = pageMeta({
  title: "Free business check · Stop losing customers between enquiry and payment",
  description: "We help growing businesses answer every enquiry, follow up every lead and see every payment, so nothing slips between the first message and the money in the bank.",
  path: "/free-business-check",
});

// The ad landing page: one offer, the free business check. Every section leads to booking it.
export default function FreeBusinessCheck() {
  const services = getServices();
  const lead = getWork().find((w) => w.data.featured);

  return (
    <>
      <section className={`ledger-grid ${s.hero}`} aria-labelledby="hero-title">
        <div className="wrap">
          <h1 className="t-display" id="hero-title">
            Stop losing customers between enquiry and payment
          </h1>
          <div className={s.heroGrid}>
            <div>
              <p className="t-lede">
                We help growing businesses answer every enquiry, follow up every lead and see every payment, so nothing slips between the first message and the money in the bank.
              </p>
              <div className={`actions ${s.heroActions}`}>
                <Link className="btn btn-primary" href={bookHref}>Book a free business check</Link>
                <Link className="btn btn-line" href="#how">How it works</Link>
              </div>
            </div>
            <HeroScene copy={getExample("home-scene") as SceneCopy} />
          </div>
        </div>
      </section>

      <FactStrip />

      <section className="section" aria-labelledby="risk-h">
        <div className="wrap">
          <div className={s.riskHead}>
            <SectionHeading heading="What are unanswered enquiries costing you?" size="display" id="risk-h" />
            <p className="t-lede">Move the sliders to match your business. You&apos;ll see roughly how much slips away each month when enquiries go unanswered.</p>
          </div>
          <RiskCalculator />
        </div>
      </section>

      <section className="section ground-paper" id="what-we-do" aria-labelledby="wwd-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="What we fix" id="wwd-h" />
            <p className="t-lede">We start with how your business really runs, then fix what costs you the most.</p>
          </div>
          <IndexRows size="large" rows={services.map((x) => ({ title: x.data.title, text: x.data.summary, href: `/what-we-do/${x.slug}` }))} />
        </div>
      </section>

      {lead && (
        <section className="section ground-deep" aria-labelledby="work-h">
          <div className="wrap">
            <div className="head-row">
              <SectionHeading heading="Results for clients like you" id="work-h" />
              <Link className="text-link" href="/work">All work</Link>
            </div>
            <CaseCard entry={lead} variant="featured" dark home />
          </div>
        </section>
      )}

      <section className="section dark" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <SectionHeading heading="How we work: fixed price, results you can see in weeks" id="how-h" className="head-block" />
          <StepsScroll steps={steps} />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap cols-2">
          <SectionHeading heading="Questions buyers ask us" id="faq-h" />
          <Faq items={getFaqs(["where-clients", "what-agent", "cost", "product-with-us", "ownership"])} />
        </div>
      </section>

      <section className={`section ${s.band}`} id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 className="t-display" id="contact-h">Find out what slow, manual work is costing you</h2>
          <p className={`t-lede ${s.bandText}`}>A free 20-minute business check. We&apos;ll show you where time and money slip away today, and tell you honestly if you don&apos;t need us.</p>
          <div className={`actions ${s.contactRow}`}>
            <Link className="btn btn-ink" href={bookHref}>Book your free check</Link>
            <a className={s.contactMail} href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
