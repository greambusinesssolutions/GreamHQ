import s from "./Rows.module.css";

/** Rows under a 2px rule: a short heading, then a line of text. They wrap to one column when narrow. */
export default function Rows({ items, dark = false }: { items: { title: string; sub?: string; text: string }[]; dark?: boolean }) {
  return (
    <div className={`${s.rows} ${dark ? s.dark : ""}`}>
      {items.map((x) => (
        <div key={x.title} className={s.row}>
          <div className={s.hd}>
            <h3 className={s.h}>{x.title}</h3>
            {x.sub && <p className={s.sub}>{x.sub}</p>}
          </div>
          <p className={s.p}>{x.text}</p>
        </div>
      ))}
    </div>
  );
}
