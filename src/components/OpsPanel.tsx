import StatusTag from "./StatusTag";
import s from "./OpsPanel.module.css";

// Hero example: one business's day running across connected systems. Marked "Example";
// the rows rise in once on load (none under reduced motion).
const rows = [
  { what: "New enquiry", detail: "Website · 9:41", status: "New" },
  { what: "Quote sent", detail: "Order 2041", status: "Sent" },
  { what: "Payment received", detail: "Order 2041", status: "Paid" },
  { what: "Stock reorder drafted", detail: "12 items running low", status: "Draft" },
  { what: "Weekly numbers", detail: "Shared with the owner", status: "Done" },
];

export default function OpsPanel() {
  return (
    <figure className={s.panel} aria-label="Example: one business's day across connected systems">
      <div className={s.head}>
        <span className={s.live}><i aria-hidden="true" />Today · all systems connected</span>
        <span className="t-label">Example</span>
      </div>
      <ul className={s.rows}>
        {rows.map((r, i) => (
          <li key={r.what} className={s.row} style={{ animationDelay: `${0.3 + i * 0.18}s` }}>
            <span className={s.what}>{r.what}</span>
            <span className={s.detail}>{r.detail}</span>
            <StatusTag status={r.status} />
          </li>
        ))}
      </ul>
      <figcaption className={s.foot}>Website, payments, stock and reports, in one place</figcaption>
    </figure>
  );
}
