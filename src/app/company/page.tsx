import Link from "next/link";
import Hero from "@/components/Hero";
import Section, { DarkGridSection, SplitSection, SectionHead, SplitHead } from "@/components/Section";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import Steps from "@/components/Steps";
import CTABand from "@/components/CTABand";
import { steps } from "@/data/steps";
import { pageMeta } from "@/lib/seo";
import s from "./company.module.css";

export const metadata = pageMeta({
  title: "Company · GREAM",
  description: "GREAM builds intelligent technology that connects systems, simplifies operations and helps businesses work smarter, operate better and achieve more.",
  path: "/company",
});

const services = [
  { title: "Business systems and software", text: "Software that runs operations, from custom applications to complete business systems." },
  { title: "AI and intelligent automation", text: "AI that removes repetitive work and improves decisions, applied where it creates measurable value." },
  { title: "Systems integration", text: "Your existing tools connected, instead of replaced." },
  { title: "Digital platforms", text: "Platforms and web applications that serve customers and open new revenue." },
  { title: "Technology strategy", text: "Clear advice on where technology will pay off, from idea to working system." },
];

// The six delivery steps as this page words them (gream-site-handoff/preview/Company.html).
const stepLines = ["How the business runs today.", "Where opportunities are lost and work is manual.", "The system, workflows and connections.", "Proven before everyday use.", "Training until it is part of the day.", "Measured and improved after launch."];

/** The vision page, for partners, investors and serious buyers. */
export default function Company() {
  return (
    <>
      <Hero
        title="Building the infrastructure for more intelligent businesses."
        lede="We build intelligent technology that connects systems, simplifies operations and helps businesses work smarter, operate better and achieve more. Today, for businesses around the world."
        notes={[
          { label: "Who we are", text: "The next generation of business operations." },
          { label: "Right now", text: <Link href="/">See what we are helping businesses with</Link> },
        ]}
      />

      <DarkGridSection labelledBy="changed-h" className={s.changed}>
        <div className={s.changedText}>
          <SplitHead id="changed-h" title="The way businesses run has changed." lede="Systems are fragmented, information is disconnected and processes stay manual. Teams spend their best hours coordinating work technology should handle. We build for the business that works the other way." />
        </div>
        <div className={s.changedRows}>
          <Rows
            dark
            items={[
              { title: "Technology works together", text: "Your tools connected into one working whole." },
              { title: "Information becomes intelligence", text: "The numbers you need, when you need them." },
              { title: "Repetitive work is handled", text: "Replies, checks and reminders done for you." },
              { title: "People focus on what matters", text: "Customers, decisions and growth." },
            ]}
          />
        </div>
      </DarkGridSection>

      <Section ground="sage" labelledBy="do-h">
        <SectionHead id="do-h" title="What we do" lede="We work where business, technology and intelligent systems meet." />
        <div className={s.grid}>
          {services.map((x) => <Card key={x.title} rule compact title={x.title} text={x.text} />)}
        </div>
      </Section>

      <Section labelledBy="steps-h">
        <SectionHead id="steps-h" title="Understand the problem. Build the right solution. Create lasting value." lede="Every engagement follows the same six steps." />
        <Steps items={steps.map(([title], i) => ({ title, text: stepLines[i] }))} />
      </Section>

      <SplitSection
        ground="mist"
        labelledBy="around-h"
        left={{ basis: 400, children: <SplitHead id="around-h" title="Technology should work around businesses, not the other way around." lede="AI is central to how we research, build and operate, combined with sound engineering, careful integration and people in control of what matters. Not AI for the sake of AI." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Rows
            items={[
              { title: "Integration over replacement", text: "We connect what you already use." },
              { title: "Simplicity over complexity", text: "Solutions people adopt on day one." },
              { title: "Intelligence over repetition", text: "Less manual work, better decisions." },
              { title: "Outcomes over features", text: "Success is the value created." },
            ]}
          />
        ) }}
      />

      <SplitSection
        labelledBy="work-h"
        left={{ basis: 400, children: <SplitHead id="work-h" title="Turning challenges into working technology." lede="Every engagement starts with the problem, then delivers the right solution and measurable value." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Card href="/work" rule compact label="Hospitality · Case study" title="Victoria Luxury Hotel" text="Every booking, room charge and restaurant bill settled before the guest leaves." />
        ) }}
      />

      <CTABand heading="Tell us what is slowing your business down. We will show you what is possible." />
    </>
  );
}
