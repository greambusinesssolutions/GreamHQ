import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";
import IndexRows from "@/components/IndexRows";
import CaseCard from "@/components/CaseCard";
import Quote from "@/components/Quote";
import HeroScene, { type SceneCopy } from "@/components/motion/HeroScene";
import RiskCalculator from "@/components/motion/RiskCalculator";
import StepsScroll from "@/components/motion/StepsScroll";
import { steps } from "@/data/steps";
import Faq from "@/components/Faq";
import BusinessCheckForm from "@/components/BusinessCheckForm";
import { getExample, getFaqs, getInsights, getServices, getWork } from "@/lib/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import s from "./home.module.css";

export const metadata = pageMeta({
  title: "GREAM Business Solutions · Stop losing customers between enquiry and payment",
  description: "We help growing businesses answer every enquiry, follow up every lead and see every payment, so nothing slips between the first message and the money in the bank.",
  path: "/",
});

export default function Home() {
  const services = getServices();
  const work = getWork();
  const featured = work.filter((w) => w.data.featured).slice(0, 2);
  const compact = work.filter((w) => !w.data.featured).slice(0, 3);
  const quoted = work.find((w) => w.data.quote);
  // The three insights the home design shows, in its order.
  const all = getInsights();
  const insights = ["what-growing-businesses-run-on", "what-an-ai-agent-should-do", "stop-losing-enquiries"].map((slug) => all.find((x) => x.slug === slug)).filter((x): x is (typeof all)[number] => !!x);

  return (
    <>
      <section className={`ledger-grid ${s.hero}`} aria-labelledby="hero-title">
        <div className="wrap">
          <h1 className="t-display" id="hero-title">
            Stop losing customers between enquiry and payment.
          </h1>
          <div className={s.heroGrid}>
            <div>
              <p className="t-lede">
                We help growing businesses answer every enquiry, follow up every lead and see every payment, so nothing slips between the first message and the money in the bank.
              </p>
              <div className={`actions ${s.heroActions}`}>
                <Link className="btn btn-primary" href="#contact">Book a free business check</Link>
                <Link className="btn btn-line" href="/work">See our work</Link>
              </div>
            </div>
            <HeroScene copy={getExample("home-scene") as SceneCopy} />
          </div>
        </div>
      </section>

      <Marquee />

      <section className="section" id="what-we-do" aria-labelledby="wwd-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="Four ways we help you grow." id="wwd-h" />
            <p className="t-lede">We start with how your business really runs, then build what makes the biggest difference.</p>
          </div>
          <IndexRows size="large" rows={services.map((x) => ({ title: x.data.title, text: x.data.summary, href: `/what-we-do/${x.slug}` }))} />
        </div>
      </section>

      <section className="section tight-top" aria-labelledby="risk-h">
        <div className="wrap">
          <div className={s.riskHead}>
            <SectionHeading heading="What are unanswered enquiries costing you?" size="display" id="risk-h" />
            <p className="t-lede">Move the sliders to match your business. You&apos;ll see roughly how much slips away each month when enquiries go unanswered.</p>
          </div>
          <RiskCalculator />
        </div>
      </section>

      <section className="section tight-top" aria-labelledby="work-h">
        <div className="wrap">
          <div className="head-row">
            <SectionHeading heading="Results, already in production." id="work-h" />
            <Link className="text-link" href="/work">All work</Link>
          </div>
          <div className={s.featured}>
            {featured.map((w, i) => <CaseCard key={w.slug} entry={w} variant="featured" dark={i === 0} home />)}
          </div>
          <div className={s.compact}>
            {compact.map((w) => <CaseCard key={w.slug} entry={w} variant="compact" home />)}
          </div>
        </div>
      </section>

      {quoted?.data.quote && (
        <section className="section ground-sage" aria-label="What a client says">
          <div className="wrap"><Quote {...quoted.data.quote} /></div>
        </section>
      )}

      <section className="section dark" aria-labelledby="how-h">
        <div className="wrap">
          <SectionHeading heading="Six clear steps. You see progress throughout." id="how-h" className="head-block" />
          <StepsScroll steps={steps} />
        </div>
      </section>

      <section className="section dark" id="company" aria-labelledby="company-h">
        <div className={`wrap ${s.company}`}>
          <SectionHeading heading="You talk to the people who build it." size="display" id="company-h" />
          <div className={s.companyBody}>
            <p className={`t-lede ${s.companyText}`}>
              No account managers in between. We work with clients across Africa, Europe, North America and the Middle East, and we're still here after launch.
            </p>
            <Link className={`text-link ${s.aboutLink}`} href="/about">About us</Link>
          </div>
        </div>
      </section>

      <section className={`ground-sage ${s.partner}`} aria-labelledby="partner-h">
        <div className={`wrap ${s.partnerIn}`}>
          <SectionHeading heading="Build products and grow, together." id="partner-h" />
          <div className={s.partnerText}>
            <p className="t-lede">Referral, delivery, white-label, technology and product partnerships, with clear terms in writing and a long-term view.</p>
            <Link className={`btn btn-ink ${s.partnerBtn}`} href="/partners">Become a partner</Link>
          </div>
        </div>
      </section>

      <section className={`section ${s.insightsBand}`} aria-labelledby="ins-h">
        <div className="wrap">
          <div className="head-row">
            <SectionHeading heading="Guides on enquiries, follow-up and payments." id="ins-h" />
            <Link className="text-link" href="/insights">All insights</Link>
          </div>
          <div className={s.insights}>
            {insights.map((x) => (
              <Link className={s.insight} key={x.slug} href={`/insights/${x.slug}`}>
                <span className="t-label">{x.data.type}</span>
                <span className="t-title">{x.data.homeTitle ?? x.data.title}</span>
                <span className={`t-small muted ${s.insightSummary}`}>{x.data.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap cols-2">
          <SectionHeading heading="Questions buyers ask us." id="faq-h" />
          <Faq items={getFaqs(["where-clients", "what-agent", "cost", "product-with-us", "ownership"])} />
        </div>
      </section>

      <section className={`section ${s.band}`} id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 className="t-display" id="contact-h">Let&apos;s find what&apos;s costing you customers.</h2>
          <div className={s.contactForm}>
            <BusinessCheckForm endpoint={site.endpoints.check} email={site.email} bookingUrl={site.bookingUrl} />
          </div>
          <p className={s.contactMail}><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
    </>
  );
}
