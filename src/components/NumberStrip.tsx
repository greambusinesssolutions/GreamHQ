import CountUp from "./motion/CountUp";
import s from "./NumberStrip.module.css";

/** The large serif number strip under a hero. Shows only real figures: a "—" placeholder is left out,
    and the strip disappears when nothing real is left. */
export default function NumberStrip({ items: all, className = "" }: { items: { value: string; label: string; suffix?: string }[]; className?: string }) {
  const items = all.filter((x) => x.value.trim() && !/^[—–-]+$/.test(x.value.trim()));
  if (!items.length) return null;
  return (
    <dl className={`${s.strip} ${className}`} style={{ ["--n" as string]: items.length }}>
      {items.map((x) => (
        <div className={s.item} key={x.label}>
          <dt className="t-label">{x.label}</dt>
          <dd className={`t-section ${s.num}`}><CountUp value={x.value} />{x.suffix && <span className={s.suffix}>{x.suffix}</span>}</dd>
        </div>
      ))}
    </dl>
  );
}
