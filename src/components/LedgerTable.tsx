import type { ReactNode } from "react";
import ExampleTag from "./ExampleTag";
import s from "./LedgerTable.module.css";

type Row = { label: string; before: string; after: string };

/** Before and after, as a ledger. The last row is the money at risk: its "before" amount is struck through on load.
    `panel`: on Ledger Green, a raised panel with no border, and the strike through the figure only (as on offer pages). */
export default function LedgerTable({ title, columns, rows, total, panel = false, children }: { title: string; columns: [string, string]; rows: Row[]; total: Row; panel?: boolean; children?: ReactNode }) {
  return (
    <div className={`${s.card} ${panel ? s.panel : ""}`}>
      <div className={s.head}>
        <span className={s.title}>{title}</span>
        <ExampleTag />
      </div>
      <table className={s.table}>
        <caption className="sr-only">{title}, example</caption>
        <thead>
          <tr><td /><th scope="col">{columns[0]}</th><th scope="col">{columns[1]}</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}><th scope="row">{r.label}</th><td>{r.before}</td><td>{r.after}</td></tr>
          ))}
          <tr className={s.total}>
            <th scope="row">{total.label}</th>
            <td className={s.owed}><s className={s.struck}>{total.before}</s></td>
            <td>{total.after}</td>
          </tr>
        </tbody>
      </table>
      {children}
    </div>
  );
}
