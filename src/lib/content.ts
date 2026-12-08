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

// Articles (content/insights/*.md): front matter title, category, summary and slug. Adding an article = adding a file.
const insightSchema = z.object({
  title: z.string(),
  category: z.string(),
  summary: z.string(),
  slug: z.string().optional(),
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
  // The dark section shows either a before-and-after ledger or a feed of example lines.
  gap: z.object({
    heading: z.string(),
    lede: z.string(),
    ledger: z.object({ title: z.string(), columns: z.tuple([z.string(), z.string()]), rows: z.array(ledgerRow), total: ledgerRow }).optional(),
    feed: z.object({ title: z.string(), items: z.array(z.object({ time: z.string(), text: z.string() })) }).optional(),
  }),
  changes: z.object({ heading: z.string(), lede: z.string().optional(), items: z.array(item) }),
  // Proof: an example quote (a key in src/content/demo.ts) or, on its own, the case card with a heading and lede.
  proof: z.union([
    z.object({ quote: z.enum(["hospitality", "hours", "customers", "numbers"]) }),
    z.object({ heading: z.string(), lede: z.string() }),
  ]),
  steps: z.object({ heading: z.string(), items: z.array(item), cta: z.boolean().default(false) }),
  cta: z.string(),
});

// Home page "Where businesses start with us" cards. Each links to its offer page once one exists.
const offerCardSchema = z.object({ title: z.string(), text: z.string(), href: z.string(), order: z.number().default(99) });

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
// Newest design order is alphabetical by slug; the slug in the front matter wins over the file name.
// Each h2 gets an id (s1, s2, ...) so the article's "In this article" links can reach it.
export const getInsights = () =>
  loadMarkdown("insights", insightSchema)
    .map((a) => {
      const sections: { id: string; title: string }[] = [];
      const html = a.html.replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
        const id = `s${sections.length + 1}`;
        sections.push({ id, title: inner.replace(/<[^>]+>/g, "") });
        return `<h2 id="${id}">${inner}</h2>`;
      });
      return { ...a, slug: a.data.slug ?? a.slug, html, sections };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
export const getOfferCards = () => loadJson("offer-cards.json", offerCardSchema).sort(byOrder);
export const getOffers = () => loadMarkdown("offers", offerSchema);

export function bySlug<E extends { slug: string }>(list: E[], slug: string, dir: string): E {
  const found = list.find((x) => x.slug === slug);
  if (!found) throw new Error(`content/${dir}: no file named ${slug}.md`);
  return found;
}

/** Simple text pages (privacy, terms) from content/pages/<slug>.md. */
export const getTextPage = (slug: string) => bySlug(loadMarkdown("pages", pageSchema), slug, "pages");
