import Link from "next/link";
import Hero from "@/components/Hero";
import Section, { DarkGridSection, SplitSection, SectionHead, SplitHead } from "@/components/Section";
import FeedPanel from "@/components/FeedPanel";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import CTABand from "@/components/CTABand";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./what-we-do.module.css";

export const metadata = pageMeta({
  title: "What we do · GREAM",
  description: "Tell us the result you want. We choose the right way to deliver it, from the tools you already use to something made just for you.",
  path: "/what-we-do",
});

/** Three services, outcome first (gream-site-handoff/preview/WhatWeDo.html). */
export default function WhatWeDo() {
  return (
    <>
      <Hero
        size="lg"
        title="Results first. We build whatever gets you there."
        lede="Tell us the result you want. We choose the right way to deliver it, from the tools you already use to something made just for you."
        notes={[
          { label: "One system", text: "Sales, bookings, stock and payments in one place." },
          { label: "Work handled", text: "Replies, reminders and checks done for you." },
          { label: "Built for you", text: "When nothing off the shelf fits." },
        ]}
        cta={{ label: "Book a free business check", href: bookHref }}
      />

      <DarkGridSection labelledBy="system-h" className={s.system}>
        <div className={s.systemText}>
          <SplitHead id="system-h" title="Run your business on one system" lede="Sales, bookings, stock, payments and reports in one place, instead of spread across chats, notebooks and spreadsheets." />
        </div>
        <div className={s.systemPanel}>
          <FeedPanel
            title="Every sale, every payment"
            items={[
              { time: "10:02", text: "Order 1051 · paid by transfer · matched" },
              { time: "10:15", text: "Room 108 · checked in · paid in full" },
              { time: "10:31", text: "Bar tab · Table 4 · settled" },
              { time: "10:44", text: "Stock low · bottled water · reorder sent" },
            ]}
          />
        </div>
      </DarkGridSection>

      <SplitSection
        ground="mist"
        labelledBy="work-h"
        left={{ basis: 400, children: <SplitHead id="work-h" title="Take the repetitive work off your team" lede="Routine replies, follow-ups, payment checks and daily reports, handled for you. Your team approves anything that matters." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Rows
            items={[
              { title: "Every enquiry answered", text: "On WhatsApp, Instagram, email and your website, day or night." },
              { title: "Follow-ups on time", text: "So interested customers come back and pay." },
              { title: "Payments matched", text: "Mismatches flagged before they become losses." },
              { title: "A daily summary", text: "Sales, payments and what is owed, every evening." },
            ]}
          />
        ) }}
      />

      <Section ground="sage" labelledBy="made-h">
        <SectionHead id="made-h" title="Something made just for you" lede="When nothing off the shelf fits, we build it around how you actually work." />
        <div className={s.grid}>
          <Card rule compact title="Websites that sell" text="Pages customers can order, book and pay from." />
          <Card rule compact title="Portals and apps" text="For your customers, your team or your partners." />
          <Card rule compact title="Your tools connected" text="The systems you already pay for, finally working together." />
        </div>
      </Section>

      <SplitSection
        labelledBy="start-h"
        left={{ basis: 400, children: <SplitHead id="start-h" title="Not sure where to start?" lede="Most businesses aren't. The free business check takes 20 minutes, and you leave knowing where time and money are being lost." /> }}
        right={{ grow: 1.1, basis: 480, children: <Link className={s.buttonInk} href={bookHref}>Book a free business check</Link> }}
      />

      <CTABand heading="Tell us the result you want. We will show you how to get there." />
    </>
  );
}
