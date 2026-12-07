import Hero from "@/components/Hero";
import Section, { DarkGridSection, SectionHead, SplitHead } from "@/components/Section";
import FeedPanel from "@/components/FeedPanel";
import Rows from "@/components/Rows";
import Card from "@/components/Card";
import CTABand from "@/components/CTABand";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./work.module.css";

export const metadata = pageMeta({
  title: "Work · GREAM",
  description: "Every project starts with the problem and ends with something the business uses every day.",
  path: "/work",
});

/** Work: the Victoria Luxury Hotel case study and Ply Oil Services (gream-site-handoff/preview/Work.html). */
export default function Work() {
  return (
    <>
      <Hero
        size="lg"
        title="Work that runs real businesses."
        lede="Every project starts with the problem and ends with something the business uses every day."
        notes={[
          { label: "Hospitality", text: "Victoria Luxury Hotel" },
          { label: "Website and care", text: "Ply Oil Services" },
        ]}
      />

      <DarkGridSection labelledBy="hotel-h" className={s.hotel}>
        <div className={s.hotelText}>
          <SplitHead id="hotel-h" title="Victoria Luxury Hotel" lede="A full hotel system: rooms, restaurant, bar and payments, in one place. One rule runs through it: nobody owes money." />
        </div>
        <div className={s.hotelPanel}>
          <FeedPanel
            title="Guest bill · Room 204"
            items={[
              { time: "14:02", text: "Room booked online · paid in full" },
              { time: "19:40", text: "Restaurant · dinner for two · added to bill" },
              { time: "22:15", text: "Bar · settled at the counter" },
              { time: "11:00", text: "Checkout · balance $0" },
            ]}
          />
        </div>
      </DarkGridSection>

      <Section labelledBy="project-h">
        <SectionHead id="project-h" title="The project" />
        <Rows
          items={[
            { title: "The situation", text: "Bookings, room charges, restaurant and bar sales were tracked separately. Money could be owed without anyone noticing until checkout." },
            { title: "What we built", text: "Online room booking and payment, a point of sale for the restaurant and bar, and one view of every guest's bill and every payment." },
            { title: "The rule it enforces", text: "Everything is paid in full before the guest gets a room or anything else." },
            { title: "What changed", text: "Every booking, room charge and restaurant bill is settled before the guest leaves, and management sees it all in one place." },
          ]}
        />
      </Section>

      <Section ground="sage" labelledBy="more-h">
        <SectionHead id="more-h" title="More of our work" />
        <div className={s.grid}>
          <Card rule compact label="Website and care" title="Ply Oil Services" text="A company website we built and have managed for two years. The same client came back to us for a full system." />
          <Card rule compact href={bookHref} label="Free business check" title="Your business next" text="Tell us what is slowing you down. We will show you what is possible." />
        </div>
      </Section>

      <CTABand heading="Want results like these?" />
    </>
  );
}
