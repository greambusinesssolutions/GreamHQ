import Hero from "./Hero";
import Section from "./Section";
import { getTextPage } from "@/lib/content";

/** A plain text page (privacy, terms) rendered from content/pages/<slug>.md. */
export default function TextPage({ slug }: { slug: string }) {
  const { data, html } = getTextPage(slug);
  return (
    <>
      <Hero title={data.title} />
      <Section ground="mist" labelledBy="hero-title">
        <div className="t-body text-page" dangerouslySetInnerHTML={{ __html: html }} />
      </Section>
    </>
  );
}
