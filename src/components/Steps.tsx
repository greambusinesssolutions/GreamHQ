import s from "./Steps.module.css";

/** Steps under a 2px rule, each with a bar that grows from the first step to the last. */
export default function Steps({ items, bars }: { items: { title: string; text: string }[]; bars?: number[] }) {
  const n = items.length;
  const width = (i: number) => bars?.[i] ?? (100 * (i + 1)) / n;
  return (
    <ol className={s.steps}>
      {items.map((x, i) => (
        <li key={x.title}>
          <div className={s.bar} style={{ width: `${width(i)}%` }} aria-hidden="true" />
          <h3 className={s.h}>{x.title}</h3>
          <p className={s.p}>{x.text}</p>
        </li>
      ))}
    </ol>
  );
}
