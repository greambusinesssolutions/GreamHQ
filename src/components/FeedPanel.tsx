import ExampleTag from "./ExampleTag";
import s from "./FeedPanel.module.css";

/** An example panel of time-stamped lines, each under a rule. Marked EXAMPLE. */
export default function FeedPanel({ title, items }: { title: string; items: { time: string; text: string }[] }) {
  return (
    <figure className={s.panel} aria-label={`${title}, example`}>
      <div className={s.head}>
        <span className={s.title}>{title}</span>
        <ExampleTag className={s.tag} />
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
