import Link from "next/link";
import Hero from "@/components/Hero";
import Section, { DarkGridSection, SplitSection, SectionHead, SplitHead } from "@/components/Section";
import Rows from "@/components/Rows";
import ExampleTag from "@/components/ExampleTag";
import CTABand from "@/components/CTABand";
import { getProducts } from "@/lib/content";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./products.module.css";

export const metadata = pageMeta({
  title: "Products · GREAM",
  description: "Products you can start with this week, and proven solutions we set up around your business.",
  path: "/products",
});

/** Products (early access) and solutions (gream-site-handoff/preview/Products.html). Products come from content/products. */
export default function Products() {
  const products = getProducts();
  return (
    <>
      <Hero
        size="lg"
        title="Ready to use. Ready to grow with."
        lede="Products you can start with this week, and proven solutions we set up around your business."
        notes={[
          { label: "Products", text: "Simple apps that do one job well." },
          { label: "Solutions", text: "Proven answers, fitted to how you work." },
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

      <DarkGridSection labelledBy="solutions-h" className={s.solutions}>
        <div className={s.solutionsText}>
          <SplitHead id="solutions-h" title="Solutions, set up for you" lede="Proven answers to common problems, fitted to how your business works. Each starts with a free business check." />
        </div>
        <div className={s.solutionsRows}>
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
        </div>
      </DarkGridSection>

      <SplitSection
        labelledBy="fit-h"
        left={{ basis: 400, children: <SplitHead id="fit-h" title="Product, solution or something new?" lede="Tell us what you want to achieve and we will point you to the right one, or build something new with you." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <div className={s.actions}>
            <Link className={s.button} href={bookHref}>Find the right fit</Link>
            <Link className={s.link} href="/partners">Build a product with us</Link>
          </div>
        ) }}
      />

      <CTABand heading="Start this week. See results in weeks." />
    </>
  );
}
