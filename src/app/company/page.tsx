import Link from "next/link";
import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import Steps from "@/components/Steps";
import Proof from "@/components/Proof";
import CTABand from "@/components/CTABand";
import { pageMeta } from "@/lib/seo";
import s from "./company.module.css";

export const metadata = pageMeta({
  title: "Company · GREAM",
  description: "We help businesses run better: more revenue, less manual work and a clear view of everything. Today, for businesses around the world.",
  path: "/company",
});

const outcomes = [
  { title: "More revenue, collected", text: "Every lead followed up, every invoice and sale paid.", href: "/offers/get-paid" },
  { title: "Hours back every week", text: "The repetitive work taken off your team, with people in control.", href: "/offers/hours-back" },
  { title: "Every customer answered", text: "Fast replies on every channel, any time.", href: "/offers/customers-answered" },
  { title: "Your numbers, clearly", text: "One view of what came in, what works and what slips.", href: "/offers/your-numbers" },
];

const steps = [
  { title: "Understand", text: "How the business runs today." },
  { title: "Find the gaps", text: "Where opportunities are lost and work is manual." },
  { title: "Design", text: "How the work will flow." },
  { title: "Build and test", text: "Proven before everyday use." },
  { title: "Get your team using it", text: "Training until it is part of the day." },
  { title: "Keep it working", text: "Measured and improved every month." },
];

const people = [
  ["Builders", "Senior engineers who design and run the work, and stay accountable for how it performs."],
  ["Operators", "People who keep everything running every day and catch issues before they cost you."],
  ["Advisers", "Commercial thinkers who start with your numbers and tell you what is worth doing."],
];

/** The vision page, for partners, investors and serious buyers (gream-site-handoff/preview/Company.html). */
export default function Company() {
  return (
    <>
      <Hero
        title="Building the infrastructure for more intelligent businesses."
        lede="We help businesses run better: more revenue, less manual work and a clear view of everything. Today, for businesses around the world."
        notes={[
          { label: "Who we are", text: "The next generation of business operations." },
          { label: "Right now", text: <Link href="/">See where businesses start with us</Link> },
        ]}
      />

      <SplitSection
        ground="dark"
        labelledBy="changed-h"
        left={{ basis: 380, children: <SplitHead id="changed-h" title="The way businesses run has changed." lede="Tools don't talk to each other, information is scattered and work stays manual. Teams spend their best hours on work that should run by itself. We make businesses work the other way." /> }}
        right={{ grow: 1.2, basis: 520, children: (
          <Rows
            dark
            items={[
              { title: "Everything works together", text: "Your tools connected into one way of working." },
              { title: "Information becomes insight", text: "The numbers you need, when you need them." },
              { title: "Repetitive work is handled", text: "Replies, checks and reminders done for you." },
              { title: "People focus on what matters", text: "Customers, decisions and growth." },
            ]}
          />
        ) }}
      />

      <Section ground="sage" labelledBy="do-h">
        <SectionHead id="do-h" title="What we do" lede="We start with the result a business needs, then make it happen." />
        <div className={s.outcomes}>
          {outcomes.map((o) => <Card key={o.title} href={o.href} rule title={o.title} text={o.text} className={s.outcome} />)}
        </div>
      </Section>

      <Section labelledBy="steps-h">
        <SectionHead id="steps-h" title="Understand the problem. Find the right solution. Create lasting value." lede="Every engagement follows the same six steps." />
        <Steps wide items={steps} />
      </Section>

      <SplitSection
        ground="mist"
        labelledBy="around-h"
        left={{ basis: 400, children: <SplitHead id="around-h" title="Technology should work around businesses, not the other way around." lede="AI is central to how we work. It is always combined with careful engineering, your existing tools and people in control of what matters. Never AI for its own sake." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Rows
            items={[
              { title: "Work around what you have", text: "We connect what you already use." },
              { title: "Simple to adopt", text: "Your team uses it from day one." },
              { title: "Less repetition", text: "Less manual work, better decisions." },
              { title: "Outcomes over features", text: "Success is the value created." },
            ]}
          />
        ) }}
      />

      <Section ground="sage" labelledBy="people-h">
        <SectionHead id="people-h" title="The people behind GREAM" lede="A small senior team, working with businesses around the world." />
        <ul className={s.people}>
          {people.map(([title, text]) => (
            <li key={title}>
              <h3 className={s.personTitle}>{title}</h3>
              <p className={s.personText}>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Proof ground="paper" heading="Turning challenges into results." />

      <CTABand heading="Tell us what is slowing your business down. We will show you what is possible." />
    </>
  );
}
