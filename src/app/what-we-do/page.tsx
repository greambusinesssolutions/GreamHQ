import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import FeedPanel from "@/components/FeedPanel";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import CTABand from "@/components/CTABand";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./what-we-do.module.css";

export const metadata = pageMeta({
  title: "What we do · GREAM",
  description: "We fit around the tools you already use, take on the repetitive work and keep it running. A person approves anything that matters.",
  path: "/what-we-do",
});

/** The results we deliver, outcome first (gream-site-handoff/preview/WhatWeDo.html). */
export default function WhatWeDo() {
  return (
    <>
      <Hero
        size="lg"
        title="Pick a result. We set it up and run it."
        lede="We fit around the tools you already use, take on the repetitive work and keep it running. A person approves anything that matters."
        notes={[
          { label: "More revenue", text: "Leads followed up, invoices paid." },
          { label: "Hours back", text: "Admin and reporting done for you." },
          { label: "Customers answered", text: "Fast replies, every channel." },
        ]}
        cta={{ label: "Book a free business check", href: bookHref }}
      />

      <SplitSection
        ground="dark"
        labelledBy="revenue-h"
        left={{ basis: 380, children: <SplitHead id="revenue-h" title="More revenue, collected" lede="Every lead followed up while it is warm. Every invoice chased until it is paid." /> }}
        right={{ grow: 1.2, basis: 520, children: (
          <FeedPanel
            title="Revenue, this week"
            items={[
              { time: "09:02", text: "Invoice 2041 paid after a reminder" },
              { time: "09:14", text: "New lead answered, call booked" },
              { time: "11:30", text: "Quote followed up, accepted" },
              { time: "16:05", text: "Overdue balance flagged for your review" },
            ]}
          />
        ) }}
      />

      <SplitSection
        labelledBy="hours-h"
        left={{ basis: 400, children: <SplitHead id="hours-h" title="Hours back every week" lede="The work your team repeats every week, done for them." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Rows
            items={[
              { title: "Reports written for you", text: "Weekly numbers, ready before Monday." },
              { title: "No more copying between tools", text: "Information entered once, everywhere it is needed." },
              { title: "Chasing done on time", text: "Follow-ups and reminders that never get forgotten." },
              { title: "Approvals in one place", text: "Your team approves what matters. The rest runs on its own." },
            ]}
          />
        ) }}
      />

      <Section ground="sage" labelledBy="answered-h">
        <SectionHead id="answered-h" title="Every customer answered" lede="Fast, consistent replies on every channel your customers use, any time of day." />
        <div className={s.grid}>
          <Card rule title="Any channel" text="Email, chat, your website and messaging apps." className={s.card} />
          <Card rule title="Any hour" text="Nights and weekends included." className={s.card} />
          <Card rule title="Handed to a person" text="When it needs a human, it reaches the right one." className={s.card} />
        </div>
      </Section>

      <SplitSection
        ground="mist"
        labelledBy="numbers-h"
        left={{ basis: 400, children: <SplitHead id="numbers-h" title="Your numbers, clearly" lede="One view of what came in, what is working and what is slipping, without asking anyone." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Rows
            items={[
              { title: "Daily and weekly", text: "Sent to you, so nobody has to dig for them." },
              { title: "Across your tools", text: "Sales, money, customers and team in one place." },
              { title: "Early warnings", text: "Problems flagged before they become costly." },
            ]}
          />
        ) }}
      />

      <CTABand heading="Tell us the result you want. We will show you how to get there." />
    </>
  );
}
