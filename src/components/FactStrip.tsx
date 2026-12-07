import Link from "next/link";
import s from "./FactStrip.module.css";

// Three true facts under the home hero: who you work with, how it's priced, and proof it runs.
const facts = [
  { title: "You talk to the people who build it", text: "No account managers in between." },
  { title: "Fixed price and timeline, in writing", text: "Agreed before anything is built." },
  { title: "Already running in production", text: "Victoria Luxury Hotel, since November 2026.", href: "/work" },
];

export default function FactStrip() {
  return (
    <section className={s.strip} aria-label="Why work with us">
      <ul className={`wrap ${s.list}`}>
        {facts.map((f) => (
          <li key={f.title}>
            <p className={s.title}>{f.title}</p>
            <p className={s.text}>{f.href ? <Link href={f.href}>{f.text}</Link> : f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
