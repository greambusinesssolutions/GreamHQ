import Link from "next/link";
import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import Rows from "@/components/Rows";
import ExampleTag from "@/components/ExampleTag";
import CTABand from "@/components/CTABand";
import { getProducts } from "@/lib/content";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./products.module.css";

export const metadata = pageMeta({
  title: "Products · GREAM",
  description: "Ready-made apps for specific industries, and solutions we set up around your business.",
  path: "/products",
});

/** Products (early access) and solutions (gream-site-handoff/preview/Products.html). Products come from content/products. */
export default function Products() {
  const products = getProducts();
  return (
    <>
      <Hero
        size="lg"
        title="Ready-made apps, and solutions set up for you."
        lede="Ready-made apps for specific industries, and solutions we set up around your business. Not sure which fits? Every engagement starts with a free business check."
        notes={[
          { label: "Products", text: "Simple apps that do one job well." },
          { label: "Solutions", text: "Set up around how you work." },
        ]}
        cta={{ label: "Book a free business check", href: bookHref }}
      />

      <Section ground="sage" labelledBy="products-h">
        <SectionHead id="products-h" title="Products" lede="Early access is open now." />
        <div className={s.grid}>
          {products.map(({ slug, data: p }) => (
            <article key={slug} className={s.product}>
              <div className={s.top}>
                <h3 className={s.name}>{p.name}</h3>
                <ExampleTag className={s.status}>{p.status.toUpperCase()}</ExampleTag>
              </div>
              <p className={s.audience}>{p.audience}</p>
              <p className={s.summary}>{p.summary}</p>
              <Link className={s.request} href={bookHref}>Request early access</Link>
            </article>
          ))}
        </div>
      </Section>

      <SplitSection
        ground="dark"
        labelledBy="solutions-h"
        left={{ basis: 380, children: <SplitHead id="solutions-h" title="Solutions, set up for you" lede="Common problems we have already solved, set up around how your business works. Each starts with a free business check." /> }}
        right={{ grow: 1.2, basis: 520, children: (
          <Rows
            dark
            items={[
              { title: "Enquiry to payment", text: "For businesses that sell through chats and calls. Every enquiry followed up until it is paid." },
              { title: "Hospitality suite", text: "For hotels, guesthouses and restaurants. Bookings, bills and payments in one place." },
              { title: "Clinic bookings", text: "Fewer missed appointments, deposits taken up front." },
              { title: "Orders and credit", text: "For distributors and wholesalers. Know who owes what, and collect it." },
              { title: "Memberships and renewals", text: "For gyms, studios and clubs. Renewals without chasing." },
            ]}
          />
        ) }}
      />

      <CTABand heading="Start this week. See results in weeks." />
    </>
  );
}
