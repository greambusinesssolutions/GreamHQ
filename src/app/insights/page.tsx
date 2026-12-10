import Link from "next/link";
import Hero from "@/components/Hero";
import Section, { SplitSection, SectionHead, SplitHead } from "@/components/Section";
import SimpleForm from "@/components/SimpleForm";
import CTABand from "@/components/CTABand";
import { getInsights } from "@/lib/content";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import s from "./insights.module.css";

export const metadata = pageMeta({ title: "Insights · GREAM", description: "Plain guides on getting paid, winning customers and running a business with less manual work.", path: "/insights" });

/** Article grid and newsletter (gream-site-handoff/preview/Insights.html), filled with the articles in content/insights. */
export default function Insights() {
  const articles = getInsights();
  return (
    <>
      <Hero
        size="lg"
        title="Insights"
        lede="Plain guides on getting paid, winning customers and running a business with less manual work."
        notes={[
          { label: "Getting paid", text: "Collect what you are owed." },
          { label: "Customers", text: "Win and keep more customers." },
          { label: "Saving time", text: "Less manual work, better decisions." },
        ]}
      />

      <Section ground="sage" labelledBy="latest-h">
        <SectionHead id="latest-h" title="Latest" />
        <div className={s.grid}>
          {articles.map((a) => (
            <Link key={a.slug} className={s.card} href={`/insights/${a.slug}`}>
              <p className={s.label}>{a.data.category}</p>
              <h3 className={s.title}>{a.data.title}</h3>
              <p className={s.summary}>{a.data.summary}</p>
              <span className={s.read}>Read</span>
            </Link>
          ))}
        </div>
      </Section>

      <SplitSection
        labelledBy="next-h"
        left={{ basis: 400, children: <SplitHead id="next-h" title="Get the next one" lede="One useful idea for your business, once a month. No spam." /> }}
        right={{ grow: 1.1, basis: 480, children: (
          <SimpleForm endpoint={site.endpoints.newsletter} email={site.email} subject="Newsletter sign-up" label="Newsletter" success="Thanks. The next one will reach your inbox." className={s.form} errorClass={s.error} successClass={s.ok}>
            <label htmlFor="nl-email" className="sr-only">Email</label>
            <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="you@business.com" className={s.input} />
            <button type="submit" className={s.subscribe}>Subscribe</button>
          </SimpleForm>
        ) }}
      />

      <CTABand heading="Rather talk it through? Book a free business check." />
    </>
  );
}
