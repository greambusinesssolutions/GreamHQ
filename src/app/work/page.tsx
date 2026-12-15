import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import FeedPanel from "@/components/FeedPanel";
import Rows from "@/components/Rows";
import CTABand from "@/components/CTABand";
import { demo } from "@/content/demo";
import { pageMeta } from "@/lib/seo";
import s from "./work.module.css";

export const metadata = pageMeta({
  title: "Work · GREAM",
  description: "We measure each project by what changed for the business.",
  path: "/work",
});

/** Work: the hospitality case study, its results and Ply Oil Services (gream-site-handoff/preview/Work.html). */
export default function Work() {
  return (
    <>
      <Hero
        size="lg"
        title="What changed for our clients."
        lede="We measure each project by what changed for the business."
        notes={[
          { label: "Nobody owes money", text: "Every bill settled before checkout." },
          { label: "Still a client", text: "They came back for more." },
        ]}
      />

      <SplitSection
        ground="dark"
        labelledBy="owing-h"
        left={{ basis: 380, children: <SplitHead id="owing-h" title="Nobody leaves owing money" lede="A hospitality business with rooms, a restaurant and a bar. Now everything is paid in full before the customer leaves." /> }}
        right={{ grow: 1.2, basis: 520, children: (
          <FeedPanel
            title="A customer's bill"
            items={[
              { time: "14:02", text: "Booked online · paid in full" },
              { time: "19:40", text: "Dinner · added to the bill" },
              { time: "22:15", text: "Bar · settled at the counter" },
              { time: "11:00", text: "Checkout · balance $0" },
            ]}
          />
        ) }}
      />

      <Section labelledBy="results-h">
        <SectionHead id="results-h" title="The results" lede="What changed in the first three months." />
        <p className={s.label}>{demo.results.label}</p>
        <ul className={s.results}>
          {demo.results.items.map((r) => (
            <li key={r.label}>
              <p className={s.value}>{r.value}</p>
              <p className={s.what}>{r.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <SplitSection
        ground="mist"
        labelledBy="story-h"
        left={{ basis: 400, children: <SplitHead id="story-h" title="The story" lede="How one hotel stopped losing money between the room, the restaurant and the bar." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <Rows
            items={[
              { title: "The result", text: "Every booking, charge and bill is settled before the customer leaves, and management sees all of it in one place." },
              { title: "The situation", text: "Bookings, room charges, restaurant and bar sales were tracked separately. Money could be owed without anyone noticing until checkout." },
              { title: "What we put in place", text: "One way of booking, charging and paying across the whole business, with every bill visible as it happens." },
              { title: "Who", text: "Victoria Luxury Hotel" },
            ]}
          />
        ) }}
      />

      <SplitSection
        ground="sage"
        labelledBy="ply-h"
        left={{ basis: 400, children: <SplitHead id="ply-h" title="Their market checks in with Ply Oil every day" lede="Ply Oil Services, an oil and gas services company based in Lagos." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <>
            <FeedPanel
              title="On every page of plyoilservices.com"
              tag="LIVE"
              items={[
                { time: "Brent crude", text: "Today's price" },
                { time: "WTI crude", text: "Today's price" },
                { time: "Naira to dollar", text: "Today's exchange rate" },
              ]}
            />
            <div className={s.plyRows}>
              <Rows
                items={[
                  { title: "The goal", text: "Look established from the start. In oil and gas, partners, clients and financiers check who is behind a company before they agree to meet." },
                  { title: "Live in under two weeks", text: "From the start of the work to a finished site their partners could visit, in under two weeks." },
                  { title: "A reason to come back", text: "Crude oil prices and the naira to dollar rate are the numbers their industry checks every day. Now people come to Ply Oil to check them." },
                  { title: "Why it pays", text: "Every return visit puts Ply Oil's name in front of the partners and clients it wants to work with, and shows a company that follows the market as closely as they do." },
                  { title: "Everything else they need", text: "What Ply Oil does, its commitments on safety and the environment, the leadership and board behind it, and a direct line to the office." },
                  { title: "Still with us", text: "We keep it running, secure and up to date as the company grows, from new services to every change in its leadership. When they needed more, they came back to us." },
                ]}
              />
            </div>
            <a className={s.visit} href="https://www.plyoilservices.com" target="_blank" rel="noopener">Visit plyoilservices.com</a>
          </>
        ) }}
      />

      <CTABand heading="Want results like these?" />
    </>
  );
}
