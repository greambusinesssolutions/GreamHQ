import { HeroFrame } from "@/components/Hero";
import BusinessCheck from "@/components/BusinessCheck";
import { site } from "@/data/site";
import { calHref } from "@/data/nav";
import { pageMeta } from "@/lib/seo";
import s from "./business-check.module.css";

export const metadata = pageMeta({
  title: "Your free business check · GREAM",
  description: "Twenty minutes. You leave knowing where time and money are being lost, and what fixing it is worth.",
  path: "/business-check",
});

const promises = ["Free, with no obligation", "A clear picture of what it is costing you", "A fixed price if you want our help", "We tell you honestly if you don't need us"];

/** The four-step free business check (gream-site-handoff/preview/BusinessCheck.html). */
export default function BusinessCheckPage() {
  return (
    <HeroFrame labelledBy="bc-title">
      <div className={s.layout}>
        <div className={s.intro}>
          <h1 className={s.h1} id="bc-title">Your free business check</h1>
          <p className={s.lede}>Twenty minutes. You leave knowing where time and money are being lost, and what fixing it is worth.</p>
          <ul className={s.list}>
            {promises.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <BusinessCheck endpoint={site.endpoints.check} email={site.email} bookingUrl={calHref} />
      </div>
    </HeroFrame>
  );
}
