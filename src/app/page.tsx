import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";
import IndexRows from "@/components/IndexRows";
import CaseCard from "@/components/CaseCard";
import RiskCalculator from "@/components/motion/RiskCalculator";
import StepsScroll from "@/components/motion/StepsScroll";
import Faq from "@/components/Faq";
import { steps } from "@/data/steps";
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

// What we do. Rows link to a service page where one exists.
const services = [
  { title: "Business systems and software", text: "Software that helps you manage operations, improve processes and solve complex challenges, from custom applications to complete business systems.", href: "/what-we-do/business-systems" },
  { title: "AI and intelligent automation", text: "AI and automation that remove repetitive work and improve decisions. Practical uses that create measurable value.", href: "/what-we-do/ai-agents" },
  { title: "Systems integration and infrastructure", text: "We connect the tools and information you already have, so you get more from them instead of replacing them without need." },
  { title: "Digital platforms and experiences", text: "Platforms, web applications and digital experiences that help you serve customers, deliver services and open new opportunities.", href: "/what-we-do/custom-software" },
  { title: "Technology strategy and consulting", text: "We help you find opportunities, weigh up technologies and decide your digital direction, from first idea to implementation." },
];

const principles = [
  ["Integration over unnecessary replacement", "We connect existing systems wherever practical."],
  ["Simplicity over complexity", "Solutions people can adopt and use without friction."],
  ["Intelligence over repetition", "AI and automation that reduce manual work and improve how you operate."],
  ["Outcomes over features", "We measure success by the value technology creates, not by what we build."],
];

const areas = [
  "Business operations and management",
  "Customer engagement and experience",
  "Financial and administrative processes",
  "Sales and commercial operations",
  "Digital infrastructure",
  "Enterprise systems and integrations",
  "Intelligent automation",
];

export default function Home() {
  const lead = getWork().find((w) => w.data.featured);

  return (
    <>
      <section className={`ledger-grid ${s.hero}`} aria-labelledby="hero-title">
        <div className="wrap">
          <h1 className={`t-display ${s.heroTitle}`} id="hero-title">The next generation of business operations.</h1>
          <div className={s.heroBody}>
            <p className="t-lede">
              Building the infrastructure for more intelligent businesses. We build technology that connects your systems, simplifies your operations and helps your business work smarter, operate better and achieve more.
            </p>
            <p className="t-body muted">From complex business challenges to technology for the future, we help organisations turn opportunities into meaningful outcomes.</p>
            <div className={`actions ${s.heroActions}`}>
              <Link className="btn btn-primary" href={bookHref}>Work with us</Link>
              <Link className="btn btn-line" href="#what-we-do">Explore what we do</Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="section ground-paper" aria-labelledby="change-h">
        <div className={`wrap ${s.statement}`}>
          <SectionHeading heading="The way businesses operate is changing." size="display" id="change-h" />
          <div className={s.statementBody}>
            <p className="t-lede">
              Businesses are becoming more complex. Systems are fragmented, information is disconnected and processes stay manual. Teams spend valuable time coordinating work that technology should make simpler.
            </p>
            <p className="t-body muted">As organisations grow, these challenges get harder to manage. We believe businesses deserve better: technology that works together, information that reaches the people who need it, and intelligent systems that take on more of the work.</p>
            <p className={`t-title ${s.close}`}>We&apos;re building towards that future.</p>
          </div>
        </div>
      </section>

      <section className="section" id="what-we-do" aria-labelledby="wwd-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="Technology built around business possibilities." id="wwd-h" />
            <p className="t-lede">We work where business, technology and intelligent systems meet, to solve problems, create opportunities and build solutions that make a difference.</p>
          </div>
          <IndexRows size="large" rows={services} />
          <div className={s.after}>
            <Link className="btn btn-ink" href={bookHref}>Discuss a project with us</Link>
          </div>
        </div>
      </section>

      <section className="section ground-deep" aria-labelledby="risk-h">
        <div className="wrap">
          <div className={s.riskHead}>
            <SectionHeading heading="What are unanswered enquiries costing you?" size="display" id="risk-h" />
            <p className="t-lede">Move the sliders to match your business. You&apos;ll see roughly how much slips away each month when enquiries go unanswered.</p>
          </div>
          <RiskCalculator />
        </div>
      </section>

      <section className="section dark" id="approach" aria-labelledby="how-h">
        <div className="wrap">
          <div className={`head-split ${s.approachHead}`}>
            <SectionHeading heading="Understand the problem. Build the right solution. Create lasting value." id="how-h" />
            <p className="t-lede">Technology should solve problems, not introduce new ones. We start with how your business runs, where the opportunities are and what needs to change.</p>
          </div>
          <StepsScroll steps={steps} />
        </div>
      </section>

      <section className="section ground-sage" aria-labelledby="phil-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="Technology should work around businesses, not the other way around." id="phil-h" />
            <p className="t-lede">The best solutions don&apos;t have to replace everything. Your business already has tools, processes and people that make it work. Our job is to understand them and make them better.</p>
          </div>
          <ul className={s.principles}>
            {principles.map(([title, text]) => (
              <li key={title}>
                <h3 className="t-title">{title}</h3>
                <p className="t-small muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section ground-paper" aria-labelledby="ai-h">
        <div className={`wrap ${s.ai}`}>
          <SectionHeading heading="AI is changing what's possible." size="display" id="ai-h" />
          <div className={s.aiBody}>
            <p className="t-lede">AI is more than another trend. It changes how software is built, how information is processed and how work gets done. At GREAM, it is central to how we research, build and solve problems.</p>
            <p className="t-body muted">We&apos;re building technology that understands context, coordinates systems, runs workflows and helps businesses operate with more independence, combined with sound engineering, reliable infrastructure, careful integration and human oversight.</p>
            <p className={`t-title ${s.close}`}>Not AI for the sake of AI. Technology that creates real value.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="next-h">
        <div className="wrap cols-2">
          <div>
            <SectionHeading heading="We don't limit our thinking to today's possibilities." id="next-h" />
            <p className={`t-body muted ${s.nextText}`}>We work across industries, business environments and technical challenges. Wherever complexity, inefficiency or limits hold a business back, technology can help.</p>
          </div>
          <ul className={s.areas} aria-label="Where we work">
            {areas.map((a) => <li key={a} className="t-title">{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="section ground-paper" aria-labelledby="work-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="Turning ideas and challenges into working technology." id="work-h" />
            <p className="t-lede">Every business has different requirements, and every challenge deserves the right solution. We start each project the same way: understand the problem, deliver the right solution, create real value.</p>
          </div>
          {lead && <div className={s.lead}><CaseCard entry={lead} variant="featured" dark home /></div>}
          <div className={s.after}>
            <Link className="btn btn-line" href="/work">Explore our work</Link>
          </div>
        </div>
      </section>

      <section className="section dark" aria-labelledby="future-h">
        <div className={`wrap ${s.future}`}>
          <SectionHeading heading="A more intelligent way to do business." size="display" id="future-h" />
          <p className="t-lede">We see a future where businesses are no longer held back by disconnected systems, manual processes or the complexity of growth.</p>
          <ul className={s.where}>
            <li className="t-title">Where technology works together.</li>
            <li className="t-title">Where information becomes intelligence.</li>
            <li className="t-title">Where intelligent systems handle repetitive work.</li>
            <li className="t-title">Where people focus on creativity, strategy, relationships and the decisions that move a business forward.</li>
          </ul>
          <p className="t-body muted">This is bigger than individual applications. It&apos;s about rethinking how businesses operate, and we&apos;re building towards it one solution at a time.</p>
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
          <h2 className="t-display" id="contact-h">Let&apos;s build something meaningful.</h2>
          <p className={`t-lede ${s.bandText}`}>
            Whether you&apos;re solving an operational challenge, exploring a new opportunity or changing how your organisation works, we&apos;d like to hear from you. Tell us what you&apos;re trying to achieve, and we&apos;ll explore how technology can help.
          </p>
          <div className={`actions ${s.contactRow}`}>
            <Link className="btn btn-ink" href={bookHref}>Start a conversation</Link>
            <a className={s.contactMail} href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
