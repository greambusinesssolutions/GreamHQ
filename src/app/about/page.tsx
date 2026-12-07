import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import IndexRows from "@/components/IndexRows";
import ClosingCta from "@/components/ClosingCta";
import StepsScroll from "@/components/motion/StepsScroll";
import { steps } from "@/data/steps";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./about.module.css";

export const metadata = pageMeta({
  title: "About GREAM · Building the infrastructure for more intelligent businesses",
  description: "GREAM builds intelligent technology that connects systems, simplifies operations and helps businesses work smarter, operate better and achieve more.",
  path: "/about",
});

// What we do. Rows link to a service page where one exists.
const services = [
  { title: "Business systems and software", text: "Software that helps businesses manage operations, improve processes and handle complex challenges, from custom applications to complete business systems.", href: "/what-we-do/business-systems" },
  { title: "AI and intelligent automation", text: "AI and automation that remove repetitive work, improve decisions and make business processes more intelligent, with practical uses that create measurable value.", href: "/what-we-do/ai-agents" },
  { title: "Systems integration and infrastructure", text: "We connect technologies, applications and information so a business gets more from the tools it already uses, instead of replacing them without need." },
  { title: "Digital platforms and experiences", text: "Platforms, web applications and digital experiences that help organisations serve customers, deliver services and open new opportunities.", href: "/what-we-do/custom-software" },
  { title: "Technology strategy and consulting", text: "We help businesses find opportunities, weigh up technologies and decide their direction, bringing technical thinking and business understanding together from first idea to implementation." },
];

const principles = [
  ["Integration over unnecessary replacement", "We connect existing systems wherever practical."],
  ["Simplicity over complexity", "Solutions people can adopt and use without unnecessary friction."],
  ["Intelligence over repetition", "AI and automation that reduce manual work and improve how organisations operate."],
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

/** The company page: GREAM's story, approach and beliefs. Current offers live on the home page. */
export default function About() {
  return (
    <>
      <section className={`ledger-grid ${s.hero}`} aria-labelledby="about-h">
        <div className="wrap">
          <SectionHeading heading="Building the infrastructure for more intelligent businesses" level={1} size="display" id="about-h" />
          <div className={s.heroBody}>
            <p className="t-lede">We build intelligent technology that connects systems, simplifies operations and helps businesses work smarter, operate better and achieve more.</p>
            <p className="t-body muted">From complex business challenges to technology for the future, we help organisations turn opportunities into results they can see.</p>
            <div className="actions">
              <Link className="btn btn-primary" href={bookHref}>Work with us</Link>
              <Link className="btn btn-line" href="#what-we-do">Explore what we do</Link>
            </div>
            <Link className={`text-link ${s.now}`} href="/">See what we&apos;re helping businesses with right now</Link>
          </div>
        </div>
      </section>

      <section className="section ground-paper" aria-labelledby="change-h">
        <div className={`wrap ${s.statement}`}>
          <SectionHeading heading="The way businesses operate is changing" size="display" id="change-h" />
          <div className={s.statementBody}>
            <p className="t-lede">Businesses are becoming more complex. Systems are fragmented. Information is disconnected. Processes stay unnecessarily manual, and teams spend valuable time coordinating work that technology should make simpler.</p>
            <p className="t-body muted">As organisations grow, these challenges get harder to manage. Businesses deserve better: technology that works together, information that reaches the people who need it, and intelligent systems that take on more of the work.</p>
            <p className={`t-title ${s.close}`}>This is what we build.</p>
          </div>
        </div>
      </section>

      <section className="section" id="what-we-do" aria-labelledby="wwd-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="What we do" id="wwd-h" />
            <p className="t-lede">We work where business, technology and intelligent systems meet: we fix what slows a business down, and build what helps it grow.</p>
          </div>
          <IndexRows size="large" rows={services} />
          <aside className={s.proof} aria-label="In production">
            <p className="t-label">In production</p>
            <p className="t-section">Victoria Luxury Hotel: every room sold and paid for online, day and night, and every restaurant and bar sale accounted for.</p>
            <Link className="text-link" href="/work/victoria-luxury-hotel">Read the case</Link>
          </aside>
          <div className={s.after}>
            <Link className="btn btn-ink" href={bookHref}>Discuss a project with us</Link>
          </div>
        </div>
      </section>

      <section className="section dark" id="approach" aria-labelledby="how-h">
        <div className="wrap">
          <div className={`head-split ${s.approachHead}`}>
            <SectionHeading heading="Understand the problem. Build the right solution. Create lasting value." id="how-h" />
            <p className="t-lede">Technology should solve problems, not introduce new ones. We start with how a business operates, where the opportunities are and what needs to change.</p>
          </div>
          <StepsScroll steps={steps} />
        </div>
      </section>

      <section className="section ground-sage" aria-labelledby="think-h">
        <div className="wrap">
          <div className="head-split">
            <SectionHeading heading="Technology should work around businesses, not the other way around" id="think-h" />
            <p className="t-lede">The best solutions don&apos;t replace everything. Businesses already have tools, processes, infrastructure and people that make them work. Our job is to understand them and make them better.</p>
          </div>
          <ul className={s.principles}>
            {principles.map(([title, text]) => (
              <li key={title}>
                <h3 className="t-title">{title}</h3>
                <p className="t-small muted">{text}</p>
              </li>
            ))}
          </ul>
          <div className={s.ai}>
            <h3 className="t-section">AI is changing what&apos;s possible</h3>
            <div className={s.aiBody}>
              <p className="t-body">AI changes how software is built, how information is processed and how work gets done. At GREAM, it is central to how we research, build, operate and solve problems.</p>
              <p className="t-body">We build intelligent technology that understands context, coordinates systems, runs workflows and helps businesses operate with greater autonomy, combined with sound engineering, reliable infrastructure, careful integration and human oversight.</p>
              <p className={`t-title ${s.close}`}>Not AI for the sake of AI. Technology that creates real value.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="who-h">
        <div className="wrap cols-2">
          <div>
            <SectionHeading heading="Who we help" id="who-h" />
            <p className={`t-body muted ${s.whoText}`}>We work across industries, business environments and technical challenges. Wherever a business meets complexity, inefficiency or limits that technology can solve, there is work for us.</p>
          </div>
          <ul className={s.areas} aria-label="Areas we work in">
            {areas.map((a) => <li key={a} className="t-title">{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="section dark" aria-labelledby="way-h">
        <div className={`wrap ${s.way}`}>
          <SectionHeading heading="A more intelligent way to do business" size="display" id="way-h" />
          <p className="t-lede">Businesses that are no longer held back by disconnected systems, manual processes or the complexity of growth.</p>
          <ul className={s.where}>
            <li className="t-title">Technology that works together.</li>
            <li className="t-title">Information that becomes intelligence.</li>
            <li className="t-title">Repetitive work handled by intelligent systems.</li>
            <li className="t-title">People free to focus on creativity, strategy, relationships and the decisions that move a business forward.</li>
          </ul>
          <p className={`t-title ${s.wayClose}`}>This is how GREAM works.</p>
        </div>
      </section>

      <ClosingCta heading="Tell us what's slowing your business down" text="We'll show you what's possible." button="Start a conversation" />
    </>
  );
}
