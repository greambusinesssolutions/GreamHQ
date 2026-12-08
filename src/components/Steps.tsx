import s from "./Steps.module.css";

/** Steps under a 2px rule, each with a bar that grows from the first step to the last. */
/** `wide`: 300px minimum columns, so six steps sit as 3 + 3 on desktop. */
export default function Steps({ items, bars, wide = false }: { items: { title: string; text: string }[]; bars?: number[]; wide?: boolean }) {
  const n = items.length;
  const width = (i: number) => bars?.[i] ?? (100 * (i + 1)) / n;
  return (
    <ol className={`${s.steps} ${wide ? s.wide : ""}`}>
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
