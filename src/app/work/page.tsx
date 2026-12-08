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
          <SplitHead id="hotel-h" title="Victoria Luxury Hotel" lede="A full hotel system: rooms, restaurant, bar and payments, in one place, live since November 2026. One rule runs through it: money first." />
        </div>
        <div className={s.hotelPanel}>
          <FeedPanel
            title="Guest bill · Room 204"
            items={[
              { time: "14:02", text: "Room booked online · paid in full" },
              { time: "19:40", text: "Restaurant · dinner for two · paid at the till" },
              { time: "22:15", text: "Bar · settled at the counter" },
              { time: "11:00", text: "Check-out · balance ₦0" },
            ]}
          />
        </div>
      </DarkGridSection>

      <Section labelledBy="project-h">
        <SectionHead id="project-h" title="The project" />
        <Rows
          items={[
            { title: "What the hotel needed", text: "Guests booking and paying online, a point of sale for the restaurant and bar, and one place where management sees rooms, sales and payments." },
            { title: "What we built", text: "The hotel's website with online booking and card payment; a front desk for arrivals, walk-ins, check-in and check-out; tills for the restaurant and bar with a daily closing; stock and deliveries; hall bookings; and reports for management." },
            { title: "How bookings and payments work", text: "A booking is confirmed only once its payment is verified. At the desk, transfers and card machine payments are recorded against the booking, and a payment link can be sent on WhatsApp or by email." },
            { title: "The restaurant and bar", text: "Sales are paid at the till, not added to the room. Voids need a manager's PIN, and each day closes with staff counting the takings before they see the expected total." },
            { title: "What the system enforces", text: "Money first: nothing is handed over until it is paid in full. The system won't check a guest in or out with a balance, and a room can't be sold twice." },
            { title: "What staff decide", text: "Managers approve refunds, no-shows and any guest allowed to leave with a balance, with a reason on record. Every action is logged." },
            { title: "What changed", text: "Rooms are sold and paid for online, day and night; every restaurant and bar sale is accounted for; and management sees rooms, sales and payments in one place." },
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
