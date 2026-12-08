import Link from "next/link";
import Hero from "@/components/Hero";
import Section, { DarkGridSection, SplitSection, SectionTitle } from "@/components/Section";
import DashboardPanel from "@/components/DashboardPanel";
import LedgerTable from "@/components/LedgerTable";
import Steps from "@/components/Steps";
import Card from "@/components/Card";
import CTABand from "@/components/CTABand";
import FactStrip from "@/components/FactStrip";
import Faq from "@/components/Faq";
import { getFaqs, getOfferCards } from "@/lib/content";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./home.module.css";

export const metadata = pageMeta({
  title: "GREAM · Answered. Paid. Done.",
  description: "For businesses tired of missed enquiries, disconnected systems, unpaid balances and repetitive work, from hotels and restaurants to shops and service businesses.",
  path: "/",
});

// Home converts visitors into booked business checks. Copy as designed (gream-site-handoff/preview/Home.html).
export default function Home() {
  const offers = getOfferCards();
  const faqs = getFaqs();

  return (
    <>
      <Hero
        lines={["Answered.", "Paid.", "Done."]}
        lede="For businesses tired of missed enquiries, disconnected systems, unpaid balances and repetitive work, from hotels and restaurants to shops and service businesses."
        notes={[
          { label: "Answered", text: "Enquiries get a reply in seconds, day or night." },
          { label: "Paid", text: "Sales matched to payments, and balances followed up before they slip." },
          { label: "Done", text: "The checking, copying and chasing, handled for you." },
        ]}
        cta={{ label: "Book a free business check", href: bookHref }}
        ctaNote="Free · 20 minutes · No obligation"
      />

      <FactStrip />

      <DarkGridSection labelledBy="view-h" className={s.viewSplit}>
        <div className={s.viewText}>
          <SectionTitle id="view-h" className={s.titleGap}>Your essential business operations, in one view. Working while you work.</SectionTitle>
          <p className={s.leadDark}>Every customer, sale and payment in one place. GREAM answers, matches and reminds for you, and shows you exactly where the money is.</p>
        </div>
        <div className={s.viewPanel}>
          <DashboardPanel
            title="Today at your business"
            stats={[
              { label: "Collected today", value: "$4,820" },
              { label: "Still owed", value: "$310", risk: true },
              { label: "Enquiries answered", value: "38 / 38" },
            ]}
            chart={{ label: "Paid this week", values: [48, 62, 55, 78, 70, 92, 84], days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"] }}
            feed={{
              label: "Just now",
              items: [
                { time: "09:14", text: "Booking paid in full · Room 204" },
                { time: "09:12", text: "Enquiry answered on WhatsApp" },
                { time: "08:57", text: "Transfer matched to order 1042" },
                { time: "08:30", text: "Reminder sent · $310 balance" },
              ],
            }}
          />
        </div>
      </DarkGridSection>

      <SplitSection
        ground="mist"
        labelledBy="lose-h"
        left={{ basis: 420, children: (
          <>
            <SectionTitle id="lose-h" className={s.titleGap}>Most businesses lose money they already earned.</SectionTitle>
            <p className={s.lead}>Not from bad sales. From sales nobody followed up, payments nobody matched and balances nobody chased. GREAM closes the gap between what you sold and what you were paid.</p>
          </>
        ) }}
        right={{ basis: 480, children: (
          <LedgerTable
            title="One month, before and after"
            columns={["Before", "With GREAM"]}
            rows={[
              { label: "Sold", before: "$48,000", after: "$48,000" },
              { label: "Paid", before: "$44,200", after: "$48,000" },
            ]}
            total={{ label: "Owed and slipping", before: "$3,800", after: "$0" }}
          >
            <p className={s.note}>An illustrative example, not a client result. What you recover depends on your business.</p>
            <Link href={bookHref}>Find out your real number</Link>
          </LedgerTable>
        ) }}
      />

      <Section labelledBy="flow-h">
        <SectionTitle id="flow-h" max={60} className={s.flowTitle}>From first message to money in the bank, in one flow.</SectionTitle>
        <Steps
          bars={[40, 60, 80, 100]}
          items={[
            { title: "A customer asks", text: "Answered at once, on the channel they used." },
            { title: "They order or book", text: "Recorded the moment it happens." },
            { title: "They pay", text: "Matched to the order. Anything missing is chased." },
            { title: "You see it all", text: "Today's numbers, on your phone." },
          ]}
        />
      </Section>

      <Section ground="sage" labelledBy="start-h">
        <SectionTitle id="start-h" max={60} className={s.startTitle}>What we're helping businesses solve right now</SectionTitle>
        <p className={s.startLead}>Each is a way in to the same team and technology. Start with the one that matters most to you.</p>
        <div className={s.offers}>
          {offers.map((o) => <Card key={o.title} href={o.href} title={o.title} text={o.text} more="See how" />)}
        </div>
      </Section>

      <SplitSection
        labelledBy="proof-h"
        gap="48px"
        left={{ basis: 380, children: (
          <>
            <SectionTitle id="proof-h" max={60}>Already working for real businesses.</SectionTitle>
            <p className={s.outcomesLabel}>What the hotel has now</p>
            <ul className={s.outcomes}>
              {["Rooms sold and paid for online, day and night", "No room sold twice", "Every restaurant and bar sale accounted for", "The owner sees the whole hotel at a glance"].map((o) => <li key={o}>{o}</li>)}
            </ul>
          </>
        ) }}
        right={{ basis: 520, children: (
          <Card href="/work" rule tone="field" size="large" label="Hospitality · Case study" title="Victoria Luxury Hotel" text="Every room paid for before it's handed over, and every restaurant and bar sale paid at the till." more="Read the case study" />
        ) }}
      />

      <SplitSection
        ground="mist"
        labelledBy="faq-h"
        align="start"
        left={{ basis: 380, children: <SectionTitle id="faq-h" max={60}>Questions buyers ask us</SectionTitle> }}
        right={{ grow: 1.2, basis: 520, children: <Faq items={faqs} /> }}
      />

      <CTABand heading="What would you change about your business tomorrow morning?" />
    </>
  );
}
