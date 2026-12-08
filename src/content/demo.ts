// DEMO DATA — every made-up value on the site lives here, so it can all be replaced in one place
// before launch (see gream-site-handoff/FILL-BEFORE-LAUNCH.md). Quotes and results keep their visible
// "EXAMPLE" labels on the page until they are real.

export const demo = {
  /** Shown wherever a price appears: Home, the offer pages and the business check. */
  price: { setup: "£1,500", monthly: "£600" },

  /** The line under every Proof block. */
  countries: "the UK, the US, Canada, the UAE and Nigeria",

  /** Home FAQ: "What if it doesn't work for us?" */
  guarantee: "If it isn't working after the first month, you don't pay the monthly fee.",

  /** The label on every example quote. */
  quoteLabel: "EXAMPLE QUOTE · REPLACE BEFORE LAUNCH",

  /** Example client quotes, by where they appear. */
  quotes: {
    hospitality: { text: "We stopped chasing payments. Every bill is settled before the guest leaves, and my team finally has time for the guests.", attribution: "Operations Manager, hospitality business" },
    hours: { text: "We got back about a day a week. The reports and reminders just happen now, and nobody on the team misses doing them.", attribution: "Founder, professional services firm" },
    customers: { text: "Customers get an answer in minutes, even at midnight. We stopped losing bookings to whoever replied first.", attribution: "Head of Sales, travel company" },
    numbers: { text: "For the first time I can see what came in, what is owed and what is working, without waiting for month end.", attribution: "Managing Director, distribution business" },
  },

  /** Work: "The results" (marked EXAMPLE NUMBERS). */
  results: {
    label: "EXAMPLE NUMBERS · REPLACE BEFORE LAUNCH",
    items: [
      { value: "100%", label: "of bills settled before checkout" },
      { value: "£0", label: "written off to unpaid stays since launch" },
      { value: "6 weeks", label: "from first call to running" },
      { value: "3 hrs", label: "saved on daily reconciliation" },
    ],
  },
} as const;

export type Quote = { text: string; attribution: string };
