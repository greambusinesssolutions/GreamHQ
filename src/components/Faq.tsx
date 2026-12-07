import s from "./Faq.module.css";

/** Questions and answers under hairlines. Native <details>, so it opens with the keyboard and without JavaScript. */
export default function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className={s.faq}>
      {items.map((x, i) => (
        <details key={x.question} className={s.item} open={i === 0}>
          <summary className={s.q}>{x.question}</summary>
          <p className={s.a}>{x.answer}</p>
        </details>
      ))}
    </div>
  );
}
