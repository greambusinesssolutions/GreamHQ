import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import DashboardPanel from "@/components/DashboardPanel";
import Rows from "@/components/Rows";
import Steps from "@/components/Steps";
import Card from "@/components/Card";
import Proof from "@/components/Proof";
import CTABand from "@/components/CTABand";
import { getOfferCards } from "@/lib/content";
import { demo } from "@/content/demo";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./home.module.css";

export const metadata = pageMeta({
  title: "GREAM · Answered. Paid. Done.",
  description: "We take the repetitive work off your team, from follow-ups and invoicing to reporting and replies, and run it for you every day.",
  path: "/",
});

const promises = [
  ["One person owns your results", "Someone who knows your business and answers for the outcome."],
  ["A report every week", "What ran, what changed and what it was worth, in plain numbers."],
  ["You stay in control", "Nothing that touches money, customers or commitments happens without your approval."],
  ["Your data stays yours", "It stays in your systems. No lock-in, and you can leave whenever you like."],
  ["We stay after launch", "We measure it and improve it every month after launch."],
  ["Straight answers", "We tell you when something isn't worth doing, even if it means less work for us."],
];

// Home converts visitors into booked business checks (gream-site-handoff/preview/Home.html).
export default function Home() {
  const offers = getOfferCards();
  return (
    <>
      <Hero
        lines={["Answered.", "Paid.", "Done."]}
        lede="We take the repetitive work off your team, from follow-ups and invoicing to reporting and replies, and run it for you every day."
        sub="For growing businesses whose teams are stretched, and whose leads, money and time keep slipping."
        notes={[
          { label: "Answered", text: "Every lead and customer gets a reply, fast, day or night." },
          { label: "Paid", text: "Every invoice and sale collected." },
          { label: "Done", text: "The repetitive work handled, so your team focuses on clients." },
        ]}
        cta={{ label: "Book a free business check", href: bookHref }}
        ctaNote="Free · 20 minutes · No obligation"
      />

      <SplitSection
        ground="dark"
        labelledBy="running-h"
        left={{ basis: 380, children: <SplitHead id="running-h" title="Your business, running while you work." lede="Leads followed up, invoices chased, reports written and customers answered, every day. A person approves anything that matters, and you see it all in one place." /> }}
        right={{ grow: 1.2, basis: 520, children: (
          <DashboardPanel
            title="What a week looks like with GREAM"
            stats={[
              { label: "Revenue collected", value: "$38,400" },
              { label: "Hours given back", value: "26 hrs" },
              { label: "Leads followed up", value: "142 / 142" },
            ]}
            chart={{ label: "Revenue this week", values: [52, 60, 58, 74, 70, 88, 82], days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] }}
            feed={[
              { time: "09:14", text: "New lead answered and booked for a call" },
              { time: "09:02", text: "Invoice 2041 paid after a reminder" },
              { time: "08:45", text: "Weekly report sent to the leadership team" },
              { time: "08:30", text: "Proposal drafted, waiting for your approval" },
            ]}
          />
        ) }}
      />

      <Section ground="sage" labelledBy="more-h">
        <SectionHead id="more-h" title="What would you like more of?" lede="Pick the result you want first. We take it from there." />
        <div className={s.offers}>
          {offers.map((o) => <Card key={o.title} href={o.href} rule title={o.title} text={o.text} className={s.offer} />)}
        </div>
      </Section>

      <SplitSection
        labelledBy="stretched-h"
        left={{ basis: 400, children: <SplitHead id="stretched-h" title="Your team is stretched. Things slip." lede="It isn't a people problem. It's too much repetitive work for the hours in the day, and it costs more than most businesses realise." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Rows
            items={[
              { title: "Leads go cold", text: "Nobody followed up in time." },
              { title: "Invoices go unpaid", text: "Nobody chased them." },
              { title: "Hours disappear", text: "Copying, checking and reporting by hand." },
              { title: "Decisions are guesses", text: "The numbers are scattered across tools." },
            ]}
          />
        ) }}
      />

      <Section ground="mist" labelledBy="how-h">
        <SectionHead id="how-h" title="How it works" lede="You know what it is worth to your business before you pay anything." />
        <Steps
          items={[
            { title: "Free business check", text: "20 minutes. We find where time and money are being lost, and what it is worth." },
            { title: "Set up in weeks", text: `Setup from ${demo.price.setup}. We fit it around the tools you already use.` },
            { title: "Run and improved monthly", text: `From ${demo.price.monthly} a month while we run it, measure it and keep making it better.` },
          ]}
        />
      </Section>

      <SplitSection
        ground="dark"
        labelledBy="faq-h"
        left={{ basis: 380, children: <SplitHead id="faq-h" title="Questions businesses ask us" lede="Straight answers before you book." /> }}
        right={{ grow: 1.2, basis: 520, children: (
          <Rows
            dark
            items={[
              { title: "Is our data safe?", text: "It stays in your own systems. We only access what the job needs, and every action is recorded." },
              { title: "What if it gets something wrong?", text: "A person approves anything that matters: money, customers and commitments." },
              { title: "Can't we do this ourselves?", text: "You can try. Most teams get a promising demo. We make it run every day, and we are responsible if it breaks." },
              { title: "We tried this before.", text: "Tell us what broke. That is usually the first thing we fix." },
              { title: "Do we have to change our tools?", text: "No. We work around the tools you already use." },
              { title: "What if it doesn't work for us?", text: demo.guarantee },
              { title: "How does pricing work?", text: `A setup fee to get it running, then a monthly fee while we run and improve it. Most clients start from ${demo.price.setup} to set up and ${demo.price.monthly} a month.` },
            ]}
          />
        ) }}
      />

      <Proof ground="mist" />

      <Section labelledBy="like-h">
        <SectionHead id="like-h" title="What working with GREAM is like" lede="Six promises we keep with every client." />
        <ul className={s.promises}>
          {promises.map(([title, text]) => (
            <li key={title}>
              <h3 className={s.promiseTitle}>{title}</h3>
              <p className={s.promiseText}>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand heading="What would you change about your business tomorrow morning?" />
    </>
  );
}
