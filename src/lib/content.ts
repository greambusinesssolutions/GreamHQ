// Content loader. Products, insights, offers, the home page offer cards and the text pages live as
// Markdown or JSON files in /content, checked against the schemas below at build time.
// To test a new offer, add one file to content/offers; no code changes needed.
import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";

const ROOT = join(process.cwd(), "content");

// ---------- Schemas ----------
const productSchema = z.object({
  name: z.string(),
  audience: z.string(),
  status: z.enum(["Live", "Early access", "Coming soon"]),
  summary: z.string(),
  price: z.string(),
  cta: z.string(),
  order: z.number().default(99),
});

export const insightTypes = ["Guide", "AI agents", "Report", "Case notes", "Talks"] as const;
const insightSchema = z.object({
  title: z.string(),
  type: z.enum(insightTypes),
  summary: z.string(),
  shortAnswer: z.string(),
  featured: z.boolean().default(false),
  order: z.number().default(99),
  related: z.array(z.string()).default([]),
  homeTitle: z.string().optional(),
});

// Offer landing pages (content/offers/*.md, served at /offers/<slug>): one file per offer being tested.
const item = z.object({ title: z.string(), text: z.string() });
const ledgerRow = z.object({ label: z.string(), before: z.string(), after: z.string() });
const offerSchema = z.object({
  title: z.string(),
  description: z.string(),
  headline: z.string(),
  lede: z.string(),
  notes: z.array(z.object({ label: z.string(), text: z.string() })),
  problems: z.object({ heading: z.string(), items: z.array(item) }),
  gap: z.object({ heading: z.string(), lede: z.string(), ledger: z.object({ title: z.string(), columns: z.tuple([z.string(), z.string()]), rows: z.array(ledgerRow), total: ledgerRow }) }),
  rows: z.object({ heading: z.string(), items: z.array(item) }),
  proof: z.object({ heading: z.string(), lede: z.string(), card: z.object({ label: z.string(), title: z.string(), text: z.string(), href: z.string() }) }),
  steps: z.object({ heading: z.string(), items: z.array(item) }),
  cta: z.string(),
});

// Home page "Where businesses start with us" cards. Each links to its offer page once one exists.
const offerCardSchema = z.object({ title: z.string(), text: z.string(), href: z.string(), order: z.number().default(99) });

// Questions buyers ask (content/faqs.json), shown on the home page.
const faqSchema = z.object({ id: z.string(), question: z.string(), answer: z.string() });

const pageSchema = z.object({ title: z.string(), description: z.string() });

// ---------- Loaders ----------
type Entry<T> = { slug: string; data: T; html: string; minutes: number };

function loadMarkdown<T>(dir: string, schema: z.ZodType<T>): Entry<T>[] {
  const folder = join(ROOT, dir);
  return readdirSync(folder)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(readFileSync(join(folder, f), "utf8"));
      const parsed = schema.safeParse(data);
      if (!parsed.success) throw new Error(`content/${dir}/${f}: ${z.prettifyError(parsed.error)}`);
      const words = content.split(/\s+/).filter(Boolean).length;
      return { slug: f.replace(/\.md$/, ""), data: parsed.data, html: marked.parse(content.trim(), { async: false }), minutes: Math.max(1, Math.ceil(words / 200)) };
    });
}

function loadJson<T>(file: string, schema: z.ZodType<T>): T[] {
  const raw = JSON.parse(readFileSync(join(ROOT, file), "utf8"));
  const parsed = z.array(schema).safeParse(raw);
  if (!parsed.success) throw new Error(`content/${file}: ${z.prettifyError(parsed.error)}`);
  return parsed.data;
}

const byOrder = <T extends { order: number }>(a: { data: T } | T, b: { data: T } | T) =>
  ("data" in a ? a.data.order : a.order) - ("data" in b ? b.data.order : b.order);

// ---------- Queries ----------
export type Product = Entry<z.infer<typeof productSchema>>;
export type Insight = Entry<z.infer<typeof insightSchema>>;

export const getProducts = () => loadMarkdown("products", productSchema).sort(byOrder);
export const getInsights = () => loadMarkdown("insights", insightSchema).sort(byOrder);
export const getOfferCards = () => loadJson("offer-cards.json", offerCardSchema).sort(byOrder);
export const getOffers = () => loadMarkdown("offers", offerSchema);
export const getFaqs = () => loadJson("faqs.json", faqSchema);

export function bySlug<T>(list: Entry<T>[], slug: string, dir: string): Entry<T> {
  const found = list.find((x) => x.slug === slug);
  if (!found) throw new Error(`content/${dir}: no file named ${slug}.md`);
  return found;
}

/** Simple text pages (privacy, terms) from content/pages/<slug>.md. */
export const getTextPage = (slug: string) => bySlug(loadMarkdown("pages", pageSchema), slug, "pages");
