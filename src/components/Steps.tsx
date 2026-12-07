import s from "./Steps.module.css";

/** Steps under a 2px rule, each with a bar that grows from the first step to the last. */
export default function Steps({ items }: { items: { title: string; text: string }[] }) {
  const n = items.length;
  return (
    <ol className={s.steps}>
      {items.map((x, i) => (
        <li key={x.title}>
          <div className={s.bar} style={{ width: `${n > 1 ? 40 + (60 * i) / (n - 1) : 100}%` }} aria-hidden="true" />
          <h3 className={s.h}>{x.title}</h3>
          <p className={s.p}>{x.text}</p>
        </li>
      ))}
    </ol>
  );
}
