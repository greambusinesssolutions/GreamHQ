import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ClosingCta from "@/components/ClosingCta";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./about.module.css";

export const metadata = pageMeta({
  title: "About GREAM · Building the infrastructure for more intelligent businesses",
  description: "GREAM builds intelligent technology that connects systems, simplifies operations and helps businesses work smarter, operate better and achieve more.",
  path: "/about",
});

/** The company page: GREAM's story, approach and beliefs. Current offers live on the home page. */
export default function About() {
  return (
    <>
      <section className={`ledger-grid ${s.hero}`} aria-labelledby="about-h">
        <div className="wrap">
          <SectionHeading heading="Building the infrastructure for more intelligent businesses" level={1} size="display" id="about-h" />
          <div className={s.heroBody}>
            <p className="t-lede">From complex business challenges to technology for the future, we help organisations turn opportunities into results they can see.</p>
            <div className="actions">
              <Link className="btn btn-primary" href={bookHref}>Work with us</Link>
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

      <section className="section" aria-labelledby="ai-h">
        <div className={`wrap ${s.ai}`}>
          <SectionHeading heading="AI is changing what's possible" size="display" id="ai-h" />
          <div className={s.aiBody}>
            <p className="t-lede">AI changes how software is built, how information is processed and how work gets done. At GREAM, it is central to how we research, build, operate and solve problems.</p>
            <p className="t-body muted">We build intelligent technology that understands context, coordinates systems, runs workflows and helps businesses operate with greater autonomy, combined with sound engineering, reliable infrastructure, careful integration and human oversight.</p>
          </div>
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
