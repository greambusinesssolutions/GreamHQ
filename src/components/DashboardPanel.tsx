import ExampleTag from "./ExampleTag";
import s from "./DashboardPanel.module.css";

type Props = {
  title: string;
  stats: { label: string; value: string }[];
  chart: { label: string; values: number[]; days: string[] };
  feed: { time: string; text: string }[];
};

/** An example week at a business: key figures, a week as bars, and what just happened.
    Every figure is illustrative and marked EXAMPLE. The panel rises in and its bars grow, once, on load. */
export default function DashboardPanel({ title, stats, chart, feed }: Props) {
  return (
    <figure className={s.panel} aria-label={`${title}, example`}>
      <div className={s.head}>
        <span className={s.title}>{title}</span>
        <ExampleTag className={s.tag} />
      </div>
      <dl className={s.stats}>
        {stats.map((x) => (
          <div key={x.label} className={s.stat}>
            <dt className={s.label}>{x.label}</dt>
            <dd className={s.value}>{x.value}</dd>
          </div>
        ))}
      </dl>
      <div className={s.lower}>
        <div className={s.cell}>
          <p className={s.chartLabel}>{chart.label}</p>
          <div className={s.chart} aria-hidden="true">
            {chart.values.map((v, i) => (
              <div key={i} className={s.bar} style={{ height: `${v}%`, animationDelay: `${0.25 + i * 0.05}s` }} />
            ))}
          </div>
          <div className={s.days} aria-hidden="true">{chart.days.map((d) => <span key={d}>{d}</span>)}</div>
        </div>
        <ul className={`${s.cell} ${s.feed}`}>
          {feed.map((x) => (
            <li key={x.time + x.text}>
              <time className={s.time}>{x.time}</time>
              <span className={s.text}>{x.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
