import ExampleTag from "./ExampleTag";
import s from "./FeedPanel.module.css";

/** A panel of labelled lines, each under a rule. Marked EXAMPLE unless `tag` says what it is (e.g. LIVE for a real feature). */
export default function FeedPanel({ title, items, tag }: { title: string; items: { time: string; text: string }[]; tag?: string }) {
  return (
    <figure className={s.panel} aria-label={tag ? title : `${title}, example`}>
      <div className={s.head}>
        <span className={s.title}>{title}</span>
        <ExampleTag className={s.tag}>{tag ?? "EXAMPLE"}</ExampleTag>
      </div>
      <ul className={s.list}>
        {items.map((x) => (
          <li key={x.time + x.text}>
            <span className={s.time}>{x.time}</span>
            <span className={s.text}>{x.text}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
