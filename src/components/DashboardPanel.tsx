import ActivityFeed from "./ActivityFeed";
import ExampleTag from "./ExampleTag";
import s from "./DashboardPanel.module.css";

type Props = {
  title: string;
  stats: { label: string; value: string; risk?: boolean }[];
  chart: { label: string; values: number[]; days: string[] };
  feed: { label: string; items: { time: string; text: string }[] };
};

/** "Today at your business": key figures, a week of payments as bars, and the latest activity.
    Every figure is illustrative and marked EXAMPLE. The panel rises in and its bars grow, once, on load. */
export default function DashboardPanel({ title, stats, chart, feed }: Props) {
  return (
    <figure className={s.panel} aria-label={`${title}, example`}>
      <div className={s.head}>
        <span className={s.title}>{title}</span>
        <ExampleTag />
      </div>
      <dl className={s.stats}>
        {stats.map((x) => (
          <div key={x.label} className={s.stat}>
            <dt className={s.label}>{x.label}</dt>
            <dd className={`${s.value} ${x.risk ? s.risk : ""}`}>{x.value}</dd>
          </div>
        ))}
      </dl>
      <div className={s.lower}>
        <div className={s.chartCell}>
          <p className={s.label}>{chart.label}</p>
          <div className={s.chart} aria-hidden="true">
            {chart.values.map((v, i) => (
              <div key={i} className={s.bar} style={{ height: `${v}%`, animationDelay: `${0.5 + i * 0.08}s` }} />
            ))}
          </div>
          <div className={s.days} aria-hidden="true">{chart.days.map((d) => <span key={d}>{d}</span>)}</div>
        </div>
        <div className={s.feedCell}>
          <ActivityFeed label={feed.label} items={feed.items} />
        </div>
      </div>
    </figure>
  );
}
