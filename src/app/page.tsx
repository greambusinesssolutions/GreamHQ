import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CaseCard from "@/components/CaseCard";
import SixSteps from "@/components/SixSteps";
import Faq from "@/components/Faq";
import OpsPanel from "@/components/OpsPanel";
import { getFaqs, getWork } from "@/lib/content";
import { site } from "@/data/site";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./home.module.css";

export const metadata = pageMeta({
  title: "GREAM · The next generation of business operations",
  description: "We build technology that connects systems, simplifies operations and helps businesses work smarter, operate better and achieve more.",
  path: "/",
});

// What we do. Cards link to a service page where one exists.
const services = [
  { title: "Business systems and software", text: "Manage operations, improve processes and solve complex challenges, from custom applications to complete business systems.", href: "/what-we-do/business-systems" },
  { title: "AI and intelligent automation", text: "Remove repetitive work and make better decisions, with practical AI that creates measurable value.", href: "/what-we-do/ai-agents" },
  { title: "Systems integration", text: "Connect the tools and information you already have, and get more from them instead of replacing them." },
  { title: "Digital platforms", text: "Platforms, web applications and digital experiences that serve customers and open new opportunities.", href: "/what-we-do/custom-software" },
  { title: "Technology strategy", text: "Find the opportunities, weigh up the technologies and decide your direction, from first idea to implementation." },
];

const facts = [
  { title: "You talk to the people who build it", text: "No account managers in between." },
  { title: "Fixed price and timeline, in writing", text: "Agreed before anything is built." },
  { title: "Already running in production", text: "Victoria Luxury Hotel, since November 2026.", href: "/work/victoria-luxury-hotel" },
];

const principles = [
  ["Integration over replacement", "We connect existing systems wherever practical."],
  ["Simplicity over complexity", "Solutions people adopt and use without friction."],
  ["Intelligence over repetition", "AI and automation that take manual work off your team."],
  ["Outcomes over features", "We measure success by the value created, not by what we build."],
];

// Who we help: where the work slows down.
const areas = [
  "Running daily operations",
  "Winning and serving customers",
  "Finance and admin",
  "Sales and orders",
  "Websites and online bookings",
  "Connecting the systems you already use",
];

// What the lead case delivers, in business terms (see content/work/victoria-luxury-hotel.md).
const outcomes = [
  "Rooms sold and paid for online, day and night",
  "No room sold twice",
  "Every restaurant and bar sale accounted for",
  "The owner sees the whole hotel at a glance",
];

export default function Home() {
  const lead = getWork().find((w) => w.data.featured);

  return (
    <>
      <section className={`dark ledger-grid ${s.hero}`} aria-labelledby="hero-title">
        <div className={`wrap ${s.heroGrid}`}>
          <div className={s.heroText}>
            <h1 className="t-display" id="hero-title">The next generation of business operations.</h1>
            <p className="t-lede">We build technology that connects your systems, simplifies your operations and helps your business work smarter, operate better and achieve more.</p>
            <div className="actions">
              <Link className="btn btn-primary" href={bookHref}>Work with us</Link>
              <Link className="btn btn-line" href="#what-we-do">Explore what we do</Link>
            </div>
          </div>
          <OpsPanel />
        </div>
      </section>

      <section className={`ground-deep ${s.facts}`} aria-label="Why work with us">
        <ul className={`wrap ${s.factList}`}>
          {facts.map((f) => (
            <li key={f.title}>
              <p className={s.factTitle}>{f.title}</p>
              <p className="t-small muted">{f.href ? <Link href={f.href}>{f.text}</Link> : f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="what-we-do" aria-labelledby="wwd-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="What we fix" id="wwd-h" />
            <p className="t-lede">Systems are fragmented, information is disconnected and too much work is still manual. We connect it, simplify it and let intelligent systems take on more of it.</p>
          </div>
          <ul className={s.cards}>
            {services.map((x) => (
              <li key={x.title}>
                {x.href ? (
                  <Link className={`lift ${s.card}`} href={x.href}>
                    <h3 className="t-title">{x.title}</h3>
                    <p className="t-small muted">{x.text}</p>
                    <span className={s.more}>Learn more</span>
                  </Link>
                ) : (
                  <div className={s.card}>
                    <h3 className="t-title">{x.title}</h3>
                    <p className="t-small muted">{x.text}</p>
                  </div>
                )}
              </li>
            ))}
            <li>
              <div className={`dark ${s.card} ${s.ctaCard}`}>
                <h3 className="t-title">Not sure where to start?</h3>
                <p className="t-small muted">Tell us what you&apos;re trying to achieve. We&apos;ll say honestly what would help most.</p>
                <Link className={`btn btn-line ${s.ctaBtn}`} href={bookHref}>Discuss a project</Link>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {lead && (
        <section className="section ground-paper" aria-labelledby="work-h">
          <div className="wrap">
            <div className="head-row">
              <SectionHeading heading="Results for clients like you" id="work-h" />
              <Link className="text-link" href="/work">All work</Link>
            </div>
            <div className={s.proof}>
              <CaseCard entry={lead} variant="featured" dark home />
              <div className={s.outcomes}>
                <p className="t-label">What the hotel has now</p>
                <ul>
                  {outcomes.map((o) => <li key={o} className="t-title">{o}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={`ground-deep ${s.who}`} aria-labelledby="who-h">
        <div className="wrap cols-2">
          <div>
            <SectionHeading heading="Who we help" id="who-h" />
            <p className={`t-lede ${s.whoText}`}>Growing businesses where work slows down, gets retyped or slips through the cracks, in any of these areas.</p>
          </div>
          <ul className={s.areas}>
            {areas.map((a) => <li key={a} className="t-title">{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="section" id="approach" aria-labelledby="how-h">
        <div className="wrap">
          <div className="head-split head-block">
            <SectionHeading heading="How we work: fixed price, results you can see in weeks" id="how-h" />
            <p className="t-lede">Six clear steps. The price and timeline are agreed in writing before anything is built, and you see progress throughout.</p>
          </div>
          <SixSteps />
        </div>
      </section>

      <section className="section ground-sage" aria-labelledby="phil-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="Why businesses choose us" id="phil-h" />
            <p className="t-lede">Technology should work around your business, not the other way around. We start from the tools, processes and people you already have.</p>
          </div>
          <ul className={s.principles}>
            {principles.map(([title, text]) => (
              <li key={title}>
                <h3 className="t-title">{title}</h3>
                <p className="t-small muted">{text}</p>
              </li>
            ))}
          </ul>
          <p className={`t-section ${s.aiLine}`}>Not AI for the sake of AI. Technology that creates real value.</p>
        </div>
      </section>

      <section className="section ground-paper" aria-labelledby="faq-h">
        <div className="wrap cols-2">
          <SectionHeading heading="Questions buyers ask us" id="faq-h" />
          <Faq items={getFaqs(["where-clients", "what-agent", "cost", "product-with-us", "ownership"])} />
        </div>
      </section>

      <section className={`section ${s.band}`} id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 className="t-display" id="contact-h">Find out what slow, manual work is costing you</h2>
          <p className={`t-lede ${s.bandText}`}>Book a call. We&apos;ll look at where time and money slip away today, and tell you honestly what would help most.</p>
          <div className={`actions ${s.contactRow}`}>
            <Link className="btn btn-ink" href={bookHref}>Start a conversation</Link>
            <a className={s.contactMail} href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
