import Link from "next/link";
import type { Metadata } from "next";
import { HeroFrame } from "@/components/Hero";
import Section, { SectionHead } from "@/components/Section";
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

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = bySlug(getInsights(), slug, "insights").data;
  return pageMeta({ title: `${d.title} · GREAM`, description: d.summary, path: `/insights/${slug}` });
}

/** An article (gream-site-handoff/preview/Article-*.html): a reading column of up to 760px, and a sticky side
    column with "In this article" links and the business check. The side column drops below the article on phones. */
export default async function Article({ params }: Params) {
  const { slug } = await params;
  const all = getInsights();
  const { data: d, html, minutes, sections } = bySlug(all, slug, "insights");
  const next = all.filter((a) => a.slug !== slug);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: d.title, description: d.summary, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}/insights/${slug}` }} />
      <HeroFrame labelledBy="article-title">
        <div className={s.hero}>
          <p className={s.crumb}><Link href="/insights">Insights</Link> · {d.category} · {minutes} min read</p>
          <h1 className={s.h1} id="article-title">{d.title}</h1>
          <p className={s.lede}>{d.summary}</p>
        </div>
      </HeroFrame>

      <section className={s.reading} aria-labelledby="article-title">
        <div className={`wrap ${s.readingIn}`}>
          <article className={s.body} dangerouslySetInnerHTML={{ __html: html }} />
          <aside className={s.side} aria-label="In this article">
            <div className={s.sticky}>
              {sections.length > 0 && (
                <nav className={s.toc}>
                  <p className={s.label}>In this article</p>
                  {sections.map((x) => <a key={x.id} href={`#${x.id}`}>{x.title}</a>)}
                </nav>
              )}
              <div className={s.check}>
                <p className={s.checkH}>Where is your business losing time and money?</p>
                <p className={s.checkText}>Find out in a free 20-minute business check.</p>
                <Link className={s.checkBtn} href={bookHref} data-primary>Book a free business check</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {next.length > 0 && (
        <Section ground="sage" labelledBy="next-h">
          <SectionHead id="next-h" title="Read next" />
          <div className={s.nextGrid}>
            {next.map((a) => (
              <Link key={a.slug} className={s.card} href={`/insights/${a.slug}`}>
                <p className={s.label}>{a.data.category}</p>
                <h3 className={s.nextTitle}>{a.data.title}</h3>
                <p className={s.summary}>{a.data.summary}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CTABand heading="Want to know where your business is losing time and money?" />
    </>
  );
}
