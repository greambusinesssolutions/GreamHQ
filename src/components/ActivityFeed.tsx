import s from "./ActivityFeed.module.css";

/** Time-stamped lines of what just happened. */
export default function ActivityFeed({ label, items }: { label: string; items: { time: string; text: string }[] }) {
  return (
    <div className={s.feed}>
      <p className={s.label}>{label}</p>
      <ul className={s.list}>
        {items.map((x) => (
          <li key={x.time + x.text}>
            <time className={s.time}>{x.time}</time>
            <span className={s.text}>{x.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
