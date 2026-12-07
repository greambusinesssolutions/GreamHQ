import Link from "next/link";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import JsonLd from "@/components/JsonLd";
import CTABand from "@/components/CTABand";
import { bySlug, getInsights } from "@/lib/content";
import { site } from "@/data/site";
import { bookHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "../insights.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => getInsights().map((x) => ({ slug: x.slug }));
type Params = { params: Promise<{ slug: string }> };

// Hidden with the rest of Insights until it's approved.
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = bySlug(getInsights(), slug, "insights").data;
  return { ...pageMeta({ title: `${d.title} · GREAM`, description: d.summary, path: `/insights/${slug}` }), robots: { index: false, follow: false } };
}

/** An article: the statement hero, the short answer, the body and a way to talk it through. */
export default async function Article({ params }: Params) {
  const { slug } = await params;
  const { data: d, html, minutes } = bySlug(getInsights(), slug, "insights");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: d.title, description: d.summary, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}/insights/${slug}` }} />
      <Hero title={d.title} lede={d.summary} notes={[{ label: d.type, text: `${minutes} min read` }]} />
      <Section labelledBy="hero-title">
        <aside className={s.answer} aria-label="The short answer">
          <p className={s.label}>The short answer</p>
          <p className={s.answerText}>{d.shortAnswer}</p>
        </aside>
        <div className={s.body} dangerouslySetInnerHTML={{ __html: html }} />
        <aside className={s.next} aria-label="Talk it through">
          <p className={s.nextTitle}>Want a second pair of eyes on this?</p>
          <p className={s.summary}>That&rsquo;s what the free business check is for. We&rsquo;ll look at how this works in your business today, and if you don&rsquo;t need us, we&rsquo;ll say so.</p>
          <Link href={bookHref}>Book a free business check</Link>
        </aside>
      </Section>
      <CTABand heading="Rather talk it through? Book a free business check." />
    </>
  );
}
