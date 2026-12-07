import SectionHeading from "@/components/SectionHeading";
import NumberStrip from "@/components/NumberStrip";
import CaseCard from "@/components/CaseCard";
import ShowMore from "@/components/ShowMore";
import ClosingCta from "@/components/ClosingCta";
import { getStats, getWork } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import s from "./work.module.css";

export const metadata = pageMeta({
  title: "Work · GREAM Business Solutions",
  description: "What we built, who for, and what changed for their business.",
  path: "/work",
});

export default function Work() {
  const stats = getStats("work");
  const work = [...getWork()].sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order);
  return (
    <>
      <section className={`ledger-grid ${s.hero}`} aria-labelledby="work-h">
        <div className="wrap">
          <SectionHeading heading="Results for clients like you" level={1} size="display" id="work-h" />
          <p className={`t-lede ${s.lede}`}>What we built, who for, and what changed.</p>
          <NumberStrip items={stats} className={s.strip} />
        </div>
      </section>
      <section className="section tight-top" aria-label="Case studies">
        <div className="wrap">
          {work.length === 1 ? (
            <CaseCard entry={work[0]} variant="featured" dark level={2} />
          ) : (
          <ShowMore initial={9} className={`${s.grid} ${work.length === 4 || work.length === 2 ? s.grid2 : ""}`}>
            {work.map((w) => <CaseCard key={w.slug} entry={w} variant="grid" level={2} />)}
          </ShowMore>
          )}
        </div>
      </section>
      <ClosingCta heading="Want results like these in your business?" />
    </>
  );
}
